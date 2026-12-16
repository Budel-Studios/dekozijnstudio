/**
 * Page scroll lock shared by everything that covers the page (request panel,
 * mobile menu). A counter, so closing one layer never unlocks the page while
 * another layer is still open.
 */
let locks = 0;

export function lockScroll() {
  locks += 1;
  if (locks === 1) document.body.style.overflow = "hidden";
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) document.body.style.overflow = "";
}
