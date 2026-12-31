// Hovering a link gives it a new random grey, which stays until the next hover.

let shade = Math.random();

function recolor(link) {
  // About a third of the time it's black, like the background, so the link disappears.
  if (Math.random() < 1 / 3) {
    link.style.color = "black";
    return;
  }
  // Move a good step from the last shade, so the change is easy to see. From 25% (dark) to 100% (white)
  shade = (shade + 0.2 + Math.random() * 0.6) % 1;
  link.style.color = `hsl(0 0% ${25 + shade * 75}%)`;
}

// Listen on the list, because the links are added later. Taps are skipped, since they open the link.
const on = (type, when) => paths.addEventListener(type, e => {
  const link = e.target.closest("a");
  if (link && when(e, link)) recolor(link);
});
on("pointerover", e => e.pointerType !== "touch");
on("focusin", (e, link) => link.matches(":focus-visible"));
