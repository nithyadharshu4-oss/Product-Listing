
let allProducts = [];
let filteredProducts = [];

const container = document.getElementById("products");
const loader = document.getElementById("loader");

function truncate(text, limit) {
  return text.length > limit ? text.slice(0, limit) + "..." : text;
}
async function fetchProducts() {
  loader.style.display = "block";

  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();

  loader.style.display = "none";

  allProducts = data;
  filteredProducts = data;

  displayProducts(filteredProducts);
}

function displayProducts(products) {
  container.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.image}">
      <div class="title">${truncate(p.title, 20)}</div>
      <div class="desc">${truncate(p.description, 60)}</div>
      <button class="price-btn">₹ ${p.price}</button>
      <button class="view-btn" onclick='viewDetails(${JSON.stringify(p)})'>View More</button>
    `;
    container.appendChild(card);
  });
}

document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  filteredProducts = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  applyFilters();
});


document.getElementById("category").addEventListener("change", applyFilters);

function applyFilters() {
  let category = document.getElementById("category").value;

  let result = [...allProducts];

  const searchValue = document.getElementById("search").value.toLowerCase();
  result = result.filter(p => p.title.toLowerCase().includes(searchValue));

  if (category !== "all") {
    result = result.filter(p => p.category === category);
  }

  filteredProducts = result;
  displayProducts(filteredProducts);
}

function sortLowHigh() {
  filteredProducts.sort((a, b) => a.price - b.price);
  displayProducts(filteredProducts);
}

function sortHighLow() {
  filteredProducts.sort((a, b) => b.price - a.price);
  displayProducts(filteredProducts);
}

function viewDetails(product) {
  const modal = document.getElementById("modal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <h3>${product.title}</h3>
    <img src="${product.image}">
    <p>${product.description}</p>
    <h4>₹ ${product.price}</h4>
    <button onclick="closeModal()">Close</button>
  `;

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
fetchProducts();