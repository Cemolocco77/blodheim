(() => {
  const dialog = document.querySelector(".trailer-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const video = dialog.querySelector("video");
  const titleEl = dialog.querySelector(".trailer-toolbar strong");
  const closeButton = dialog.querySelector("button");
  let currentSrc = "";

  for (const link of document.querySelectorAll("[data-trailer]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const targetSrc = link.href;
      if (link.dataset.poster) video.poster = link.dataset.poster;
      if (titleEl && link.dataset.title) {
        titleEl.textContent = link.dataset.title;
        dialog.setAttribute("aria-label", link.dataset.title);
        video.setAttribute("aria-label", link.dataset.title);
      }
      if (currentSrc !== targetSrc) {
        video.pause();
        video.src = targetSrc;
        video.load();
        currentSrc = targetSrc;
      }
      dialog.showModal();
      video.play().catch(() => { /* Native controls allow manual playback. */ });
    });
  }
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => video.pause());
})();
