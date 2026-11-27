async function loadRelease() {
  try {
    const response = await fetch("/downloads/kaanu.json", { cache: "no-cache" });
    if (!response.ok) return;
    const { version } = await response.json();
    if (typeof version !== "string" || !version) return;

    document.querySelector("[data-release-status]").textContent = "Version " + version;
    document.querySelector(".download").hidden = false;
  } catch {
    // The portfolio is usable without an available release.
  }
}

loadRelease();
