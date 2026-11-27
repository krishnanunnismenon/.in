(() => {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;

  const gallery = document.querySelector(".gallery");
  const scenes = Array.from(gallery.querySelectorAll(".scene"));
  const plates = scenes.map(scene => scene.querySelector(".plate"));
  const screen = gallery.querySelector(".screen");
  const frames = screen.querySelector(".frames");
  if (scenes.length < 2) return;

  const navigation = scenes.map((scene, index) => {
    const link = document.createElement("a");
    link.href = "#" + scene.id;
    link.textContent = String(index + 1).padStart(2, "0");
    link.setAttribute("aria-label", scene.querySelector("h2").textContent.replace(/\s+/g, " ").trim());
    return link;
  });
  navigation[0].setAttribute("aria-current", "location");
  screen.querySelector(".reel-nav").append(...navigation);

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => {
    frames.append(...plates);
    screen.hidden = false;
    gallery.classList.add("is-enhanced");

    // One timeline owns all scene transitions. ScrollTrigger samples native scroll.
    let active = -1;
    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: gallery,
        start: "top top",
        end: () => "+=" + (scenes.at(-1).offsetTop - scenes[0].offsetTop),
        scrub: 0.32,
      },
      onUpdate() {
        const index = Math.min(scenes.length - 1, Math.floor(this.time() + 0.35));
        if (index === active) return;
        active = index;
        navigation.forEach((link, position) => {
          if (position === index) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
    });

    gsap.set(plates.slice(1), { autoAlpha: 0, xPercent: 22, z: -110, rotationY: -16, rotation: 4 });
    timeline.to({}, { duration: scenes.length - 1 }, 0);
    plates.slice(1).forEach((plate, position) => {
      const boundary = position + 1;
      const start = boundary - 0.58;
      const subjects = plate.querySelectorAll("[data-drift]");
      timeline
        .to(plates[position], { autoAlpha: 0, xPercent: -18, z: -130, rotationY: 16, rotation: -4, duration: 0.54 }, start)
        .to(plate, { autoAlpha: 1, xPercent: 0, z: 0, rotationY: 0, rotation: 0, duration: 0.54 }, start);
      if (subjects.length) {
        timeline.fromTo(subjects, { yPercent: 22 }, {
          yPercent: 0, duration: 0.42, stagger: 0.05, ease: "power2.out",
        }, start + 0.07);
      }
    });

    return () => {
      scenes.forEach((scene, index) => scene.append(plates[index]));
      screen.hidden = true;
      gallery.classList.remove("is-enhanced");
    };
  });
})();
