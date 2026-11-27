#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
    printf 'Usage: %s /path/to/signed-kaanu.apk\n' "$0" >&2
    exit 2
fi

apk=$1
tools=${ANDROID_BUILD_TOOLS:-"$HOME/Library/Android/sdk/build-tools/36.0.0"}
project=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
downloads="$project/public/downloads"

"$tools/apksigner" verify "$apk"
badging=$("$tools/aapt" dump badging "$apk")
case "$badging" in
    *"package: name='in.krishnanunni.kaanu'"*) ;;
    *) printf 'This APK is for a different Android app.\n' >&2; exit 1 ;;
esac
case "$badging" in
    *"application-debuggable"*) printf 'Stage a signed release build.\n' >&2; exit 1 ;;
esac
version=$(printf '%s\n' "$badging" | sed -n "s/^package: .*versionName='\([0-9][0-9.]*\)'.*/\1/p")
if [ -z "$version" ]; then
    printf 'Could not read the Kaanu version.\n' >&2
    exit 1
fi

mkdir -p "$downloads"
scratch=$(mktemp -d "$downloads/.stage.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
cp "$apk" "$scratch/kaanu.apk"
printf '{"version":"%s"}\n' "$version" > "$scratch/kaanu.json"
mv -f "$scratch/kaanu.apk" "$downloads/kaanu.apk"
mv -f "$scratch/kaanu.json" "$downloads/kaanu.json"
printf 'Kaanu %s is ready for deployment.\n' "$version"
