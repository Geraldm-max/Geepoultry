// ✅ Show welcome popup ONLY on home page
window.addEventListener("load", () => {
  const path = window.location.pathname;
  if (path.endsWith("index.html") || path === "/" || path === "") {
    setTimeout(() => {
      alert("🐔 Welcome to Gee Poultry Farm! Pure Local Kienyeji Poultry.");
    }, 800);
  }
});

// ✅ Highlight active page in navbar automatically
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// ✅ Lightbox for gallery images
const galleryImages = document.querySelectorAll(".gallery img");

if (galleryImages.length > 0) {
  // Create lightbox overlay
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  document.body.appendChild(lightbox);

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.classList.add("active");
      const lightboxImg = document.createElement("img");
      lightboxImg.src = img.src;
      // Clear old image
      while (lightbox.firstChild) {
        lightbox.removeChild(lightbox.firstChild);
      }
      lightbox.appendChild(lightboxImg);
    });
  });

  // Close lightbox on click
  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });
}
