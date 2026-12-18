const navigation = document.querySelector(".top-navigation");
const cherryToggle = document.getElementById("cherryToggle");
const mainMenu = document.getElementById("mainMenu");

cherryToggle.addEventListener("click", () => {
  const closing = !navigation.classList.contains("menu-closed");
  navigation.classList.toggle("menu-closed", closing);
  cherryToggle.setAttribute("aria-expanded", String(!closing));
  cherryToggle.setAttribute("aria-label", closing ? "Show navigation menu" : "Hide navigation menu");
});

mainMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 640px)").matches) {
      navigation.classList.add("menu-closed");
      cherryToggle.setAttribute("aria-expanded", "false");
      cherryToggle.setAttribute("aria-label", "Show navigation menu");
    }
  });
});

const portraitStack = document.getElementById("portraitStack");
portraitStack.addEventListener("click", () => {
  const swapped = portraitStack.classList.toggle("is-swapped");
  portraitStack.setAttribute("aria-label", swapped
    ? "Switch profile photographs. Photo two is currently in front."
    : "Switch profile photographs. Photo one is currently in front.");
});

const backgroundVideo = document.querySelector(".background-video");
backgroundVideo?.play().catch(() => {
  // The background image remains visible if the browser blocks autoplay.
});
