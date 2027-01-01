const sceneButtons = document.querySelectorAll("[data-scene]");
const media = document.querySelector("#gameplay-media");
const caption = document.querySelector("#scene-caption");
const combat = media.firstElementChild;

const scenes = {
  combat: {
    description: "Draw a hand, then choose what to cast before the enemy takes its turn.",
    media: combat,
  },
  encounter: {
    description: "Meet creatures such as the Crystal Wisp as you fight your way up the climb.",
    media: new Image(420, 914),
  },
  home: {
    description: "Return to the home screen to start another run or open the Codex.",
    media: new Image(420, 914),
  },
};

scenes.encounter.media.src = "assets/page-slide.webp";
scenes.encounter.media.alt = "Crystal Wisp encounter in a purple and gold arena";
scenes.home.media.src = "assets/cast-or-die-menu.webp";
scenes.home.media.alt = "Code home screen with a painted kingdom and Play button";

for (const button of sceneButtons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;

    combat.pause();
    const scene = scenes[button.dataset.scene];
    media.replaceChildren(scene.media);
    caption.textContent = scene.description;
    for (const control of sceneButtons) {
      control.setAttribute("aria-pressed", String(control === button));
    }
  });
}
