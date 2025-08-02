window.addEventListener("load", () => {
  const bars = document.querySelectorAll(".progress-bar");

  bars.forEach(bar => {
    const progress = bar.querySelector(".progress");
    const percent = bar.getAttribute("data-percent");
    progress.style.width = percent;
  });
});
