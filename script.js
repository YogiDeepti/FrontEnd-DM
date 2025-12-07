// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Thumbnail to main image switching
const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.getElementById("mainImage");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {

    // Remove active class from all thumbnails
    thumbs.forEach(t => t.classList.remove("active"));

    // Add active class to selected thumbnail
    thumb.classList.add("active");

    // Replace main image
    mainImage.src = thumb.src;
  });
});



//You may Also Like

const grid = document.querySelector('.products-grid');

let isDown = false;
let startX;
let scrollLeft;

grid.addEventListener('mousedown', (e) => {
  isDown = true;
  grid.classList.add('active');
  startX = e.pageX - grid.offsetLeft;
  scrollLeft = grid.scrollLeft;
});
grid.addEventListener('mouseleave', () => {
  isDown = false;
  grid.classList.remove('active');
});
grid.addEventListener('mouseup', () => {
  isDown = false;
  grid.classList.remove('active');
});
grid.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - grid.offsetLeft;
  const walk = (x - startX) * 2; // scroll-fast
  grid.scrollLeft = scrollLeft - walk;
});


//Review Section

