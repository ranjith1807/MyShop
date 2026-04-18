let currUser = JSON.parse(localStorage.getItem("currUser"));

if (!currUser) {
  window.location.href = "../login/login.html";
} else {
  let products = [];
  const productContainer = document.getElementById("product-container");
  const searchInput = document.getElementById("searchInput");
  const categoryTabs = document.querySelectorAll(".filter");
  const applyFilterBtn = document.getElementById("applyFilterBtn");

  const colorIds = ["red", "blue", "green", "black", "white"];
  const sizeIds = ["s", "m", "l", "xl"];

  async function fetchProducts() {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();

      products = data.map((item) => ({
        ...item,
        colors: generateRandomOptions(colorIds, 2),
        sizes: generateRandomOptions(sizeIds, 3),
      }));

      renderProducts(products);
    } catch (error) {
      console.error("Failed to load products:", error);
    }
  }

  function generateRandomOptions(optionsArr, count) {
    const shuffled = [...optionsArr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  function renderProducts(itemsToRender) {
    productContainer.innerHTML = "";

    const activeTab = document
      .querySelector(".filter.active")
      .textContent.trim()
      .toLowerCase();

    if (activeTab === "all") {
 
      if (itemsToRender.length > 0) {
        const section = document.createElement("section");
        section.innerHTML = `
          <div class="items">
            ${itemsToRender.map((item) => generateProductCard(item)).join("")}
          </div>
        `;
        productContainer.appendChild(section);
      }
    } else {
      
      let categoryString = "";
      if (activeTab === "mens") categoryString = "men's clothing";
      else if (activeTab === "womens") categoryString = "women's clothing";
      else if (activeTab === "jewellery") categoryString = "jewelery";
      else if (activeTab === "electronics") categoryString = "electronics";

      const categoryItems = itemsToRender.filter(
        (p) => p.category === categoryString
      );

      if (categoryItems.length > 0) {
        const section = document.createElement("section");
        const titleText = categoryString.replace(/(^\w|\s\w)/g, (m) =>
          m.toUpperCase()
        );

        section.innerHTML = `
          <h3>${titleText}</h3>
          <div class="items">
            ${categoryItems.map((item) => generateProductCard(item)).join("")}
          </div>
        `;
        productContainer.appendChild(section);
      }
    }

    // Attach "Add to Cart" listeners to the newly rendered buttons
    document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.target.dataset.id);
        addToCart(id);
      });
    });
  }

  function generateProductCard(product) {
    const colorMap = {
      red: "#ff0000",
      blue: "#0000ff",
      green: "#008000",
      black: "#000000",
      white: "#ffffff",
    };

    const colorCircles = product.colors
      .map(
        (c) =>
          `<div class="circle" style="background-color: ${colorMap[c]};"></div>`
      )
      .join("");

    const displayTitle =
      product.title.length > 35
        ? product.title.substring(0, 35) + "..."
        : product.title;

    return `
      <div class="item">
        <img src="${product.image}" alt="${product.title}" />
        <div class="info">
          <div class="title">${displayTitle}</div>
          <div class="row">
            <div class="price"><b>$${product.price}</b></div>
            <div class="sized">${product.sizes
              .map((s) => s.toUpperCase())
              .join(", ")}</div>
          </div>
          <div class="colors">
            Colors: <div class="row" style="margin-left: 5px; margin-bottom: 0;">${colorCircles}</div>
          </div>
          <div class="row" style="margin-top: 10px;">Rating: ${
            product.rating.rate
          } ⭐</div>
        </div>
        <button class="add-to-cart-btn" data-id="${
          product.id
        }">Add To Cart</button>
      </div>
    `;
  }

  function applyFilters() {
    let filtered = products;

    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchTerm)
      );
    }

    const selectedColors = Array.from(
      document.querySelectorAll('aside input[name="color"]:checked')
    ).map((input) => input.id);
    if (selectedColors.length > 0) {
      filtered = filtered.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c))
      );
    }

    const selectedSizes = Array.from(
      document.querySelectorAll('aside input[name="size"]:checked')
    ).map((input) => input.id);
    if (selectedSizes.length > 0) {
      filtered = filtered.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    const selectedPrices = Array.from(
      document.querySelectorAll('aside input[name="prange"]:checked')
    ).map((input) => input.id);
    if (selectedPrices.length > 0) {
      filtered = filtered.filter((p) => {
        return selectedPrices.some((range) => {
          if (range === "0-25") return p.price >= 0 && p.price <= 25;
          if (range === "25-50") return p.price > 25 && p.price <= 50;
          if (range === "50-100") return p.price > 50 && p.price <= 100;
          if (range === "100on") return p.price > 100;
        });
      });
    }

    const ratingFilter = parseFloat(document.getElementById("range").value);
    if (ratingFilter > 0) {
      filtered = filtered.filter((p) => p.rating.rate >= ratingFilter);
    }

    renderProducts(filtered);
  }

  function addToCart(id) {
    const product = products.find((p) => p.id === id);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.id === id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title.substring(0, 20)}... added to your cart!`);
  }

  searchInput.addEventListener("input", applyFilters);

  applyFilterBtn.addEventListener("click", applyFilters);

  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      categoryTabs.forEach((f) => f.classList.remove("active"));
      e.target.classList.add("active");
      applyFilters();
    });
  });

  fetchProducts();
}
