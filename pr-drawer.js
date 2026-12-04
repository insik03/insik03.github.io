const drawer = document.querySelector("#pr-drawer");
const trigger = document.querySelector(".pr-trigger");
const fallback = document.querySelector(".pr-fallback");

if (drawer && trigger && fallback && typeof drawer.showModal === "function") {
  trigger.addEventListener("click", () => drawer.showModal());
  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.close();
  });
  fallback.hidden = true;
  trigger.hidden = false;
}
