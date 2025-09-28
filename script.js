// Array of product objects
const products = [
  { name: "Laptop", price: 1200 },
  { name: "Smartphone", price: 800 },
  { name: "Headphones", price: 100 },
  { name: "Smartwatch", price: 250 },
  { name: "Keyboard", price: 50 },
  { name: "Mouse", price: 30 }
];

const container = document.getElementById("product-container");
const searchInput = document.getElementById("search");

// Function to display products (using a loop)
function displayProducts(filterText = "") {
  container.innerHTML = ""; // Clear previous list

  // Loop through products
  for (let i = 0; i < products.length; i++) {
    const product = products[i];

    // Filter based on search
    if (product.name.toLowerCase().includes(filterText.toLowerCase())) {
      const div = document.createElement("div");
      div.className = "product-item";
      div.innerHTML = `<strong>${product.name}</strong> - $${product.price}`;
      container.appendChild(div);
    }
  }
}

// Listen for search input
searchInput.addEventListener("input", (e) => {
  displayProducts(e.target.value);
});

// Display all products initially
displayProducts();
