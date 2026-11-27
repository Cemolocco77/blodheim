(() => {
  const dialog = document.querySelector(".trailer-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const video = dialog.querySelector("video");
  const closeButton = dialog.querySelector("button");

  for (const link of document.querySelectorAll("[data-trailer]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      dialog.showModal();
      if (!video.hasAttribute("src")) video.src = link.href;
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
