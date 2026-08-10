// ---------- SELECT ELEMENTS ----------
const carousel = document.getElementById("carousel");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const dotsWrap = document.getElementById("carouselDots");
const countEl = document.getElementById("carouselCount");


// ---------- YOUR IMAGES ----------
const images = [
  {
    src: "imgs/todoevents/cfda/cfda1.png",
    title: "CFDA Awards — production still"
  }
];


// ---------- CREATE SLIDES ----------
let current = 0;

images.forEach((image, i) => {

  const slide = document.createElement("div");

  slide.className = "slide" + (i === 0 ? " active" : "");

  slide.innerHTML = `
    <img 
      src="${image.src}" 
      alt="${image.title}"
      style="width:100%; height:100%; object-fit:cover;"
    >
  `;

  carousel.insertBefore(
    slide,
    carousel.querySelector(".carousel-controls")
  );


  // Create dot
  const dot = document.createElement("button");

  dot.className = "cdot" + (i === 0 ? " active" : "");

  dot.setAttribute("aria-label", `Go to image ${i + 1}`);

  dot.addEventListener("click", () => {
    goTo(i);
  });

  dotsWrap.appendChild(dot);

});


// ---------- GET CREATED SLIDES ----------
const slideEls = carousel.querySelectorAll(".slide");
const dotEls = dotsWrap.querySelectorAll(".cdot");


// ---------- DISPLAY CURRENT SLIDE ----------
function render() {

  slideEls.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
  });

  dotEls.forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });

  countEl.textContent =
    `${String(current + 1).padStart(2, "0")} — ${String(images.length).padStart(2, "0")}`;
}


// ---------- GO TO SLIDE ----------
function goTo(index) {

  current = (index + images.length) % images.length;

  render();

}


// ---------- ARROWS ----------
nextBtn.addEventListener("click", () => {
  goTo(current + 1);
});

prevBtn.addEventListener("click", () => {
  goTo(current - 1);
});


// ---------- INITIALIZE ----------
render();
```
