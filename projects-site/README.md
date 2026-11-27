# Personal projects

The Vercel project for `projects.krishnanunni.in`. Kaanu is the first entry.
Site files are in `public/`. To add a project or a scene, add a `section.scene` with
a unique ID, one `h2`, and one `.plate` with a `.plate-art` body in `public/index.html`. The scene index
and scroll timeline use that markup.

The gallery uses GSAP and ScrollTrigger 3.14.2. Both scripts are served locally
from `public/vendor/` with the license notices bundled by GreenSock. With reduced
motion enabled, the gallery uses a regular page layout with all scenes in order.

The full-screen stage stays in place while native scrolling advances the scenes.
Use a unique ID for each scene so readers can link directly to it. Geist Sans is
bundled with the gallery under the SIL Open Font License. The mobile layout puts
the artwork above the scene text, and short viewports use the static layout.

## Run locally

```sh
python3 -m http.server 8000 --directory public
```

## Add the Kaanu download

Build and sign the APK in the separate Kaanu Android project. From the gallery directory,
stage the signed file using its full path.

```sh
sh stage-kaanu-release.sh /path/to/kaanu-0.1.0-release.apk
```

The script verifies the signature and Android package, then writes the APK and release
metadata under `public/downloads/`. The download button appears when the metadata is
available. Set `ANDROID_BUILD_TOOLS` if your Android Build Tools use a different path.

For CLI deployments, the staged files are included in the upload. For Git-based
deployments, include both staged files in the deployed revision.

## Publish updates to Vercel

From this directory:

```sh
npx vercel link --project krishnanunni-projects
npx vercel --prod
```

Sign in with `npx vercel login` if prompted. The gallery uses the existing
`krishnanunni-projects` Vercel project. To deploy from Git, connect
`krishnanunnismenon/.in` to that project and set **Root Directory** to
`projects-site`. Vercel serves `public/` directly for the gallery.
The repository root builds the main portfolio separately.

## Connect the Namecheap subdomain

1. In the Vercel project's **Settings → Domains**, confirm
   `projects.krishnanunni.in` is attached and check the current CNAME target.
2. In Namecheap, open **Domain List → Manage → Advanced DNS → Host Records**.
   Add a **CNAME Record** with host `projects`, value
   `1ecdb7a10d5455c2.vercel-dns-017.com`, and Automatic TTL.
3. Wait for Vercel to mark the subdomain valid. Open the page and confirm the
   APK downloads after staging a signed release.

[Vercel custom domains](https://vercel.com/docs/domains/set-up-custom-domain) ·
[Namecheap CNAME records](https://www.namecheap.com/support/knowledgebase/article.aspx/9646/2237/how-to-create-a-cname-record-for-your-domain/)
