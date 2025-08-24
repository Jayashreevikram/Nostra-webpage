function toggleMenu() {
  let menu = document.querySelector(".navbar-desc");
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

// 🔹 Basic Search + Filter
let searchBar = document.getElementById("searchBar");
let filterCategory = document.getElementById("filterCategory");

searchBar.addEventListener("input", filterProducts);
filterCategory.addEventListener("change", filterProducts);

function filterProducts() {
  let searchText = searchBar.value.toLowerCase();
  let selectedCategory = filterCategory.value;

  let products = document.querySelectorAll(".grid > div"); // Men, Women, Kids sections

  products.forEach((section) => {
    let sectionName = section.className.toLowerCase();

    // Show/Hide by category
    if (selectedCategory !== "all" && !sectionName.includes(selectedCategory)) {
      section.style.display = "none";
    } else {
      section.style.display = "block";

      // Search inside images
      let imgs = section.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.alt.toLowerCase().includes(searchText)) {
          img.parentElement.style.display = "block";
        } else {
          img.parentElement.style.display = "none";
        }
      });
    }
  });
}