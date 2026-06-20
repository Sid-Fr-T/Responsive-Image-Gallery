const images = document.querySelectorAll(".gallery-img");
const buttons = document.querySelectorAll(".filter-btn");

function filterImages(category) {

  images.forEach(function (img) {

    if (category === "all") {
      img.classList.remove("hide");
    } else {
      if (img.dataset.category === category) {
        img.classList.remove("hide");
      } else {
        img.classList.add("hide");
      }
    }

  });

  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");
}