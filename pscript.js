console.log("Script loaded");

/*    products   */

let defaultProducts = {
  women: [
    { id: 1, name: "Black One Piece", price: 1099, image: "blackone.png" },
    { id: 2, name: "Navy Blue One Piece", price: 1199, image: "navyblueone.png" },
    { id: 3, name: "Brown One Piece", price: 1949, image: "brownone.png" },
    { id: 4, name: "Burgundy One Piece", price: 1199, image: "burgundyone.png" }
  ],
  men: [
    { id: 5, name: "Cactus Shorts", price: 599, image: "cactus.png" },
    { id: 6, name: "WaterMelon Shorts", price: 599, image: "watermelon.png" },
    { id: 7, name: "Whale Shorts", price: 1199, image: "whale.png" }
  ],
  hats: [
    { id: 8, name: "Men Straw Hat", price: 299, image: "menhat.png" },
    { id: 9, name: "Women Straw Hat", price: 299, image: "womenhat.png" },
    { id: 10, name: "Olive Bucket Hat", price: 199, image: "buckethat.png" },
    { id: 11, name: "Cat Cap", price: 149, image: "catcap.jpg" }
  ],
  glasses: [
    { id: 12, name: "Retro Rectangle Pink Sunglasses", price: 249, image: "pinksun.jpg" },
    { id: 13, name: "Vintage Rectangle Brown Sunglasses", price: 249, image: "brownsun.jpg" },
    { id: 14, name: "Oval Black Sunglasses", price: 199, image: "blacksun.png" },
    { id: 15, name: "Vintage Rectangle Green Sunglasses", price: 249, image: "greensun.jpg" }
  ],
  surf: [
    { id:16, name: "Blue Wood Surfing Board", price: 4499, image: "bluewood.jpg" },
    { id:17, name: "Handmade Wood Surfing Board", price: 4999, image: "wood.png" }
  ],
  diving: [
    { id: 18, name: "Pink Diving Mask", price: 799, image: "pinkdive.jpg" },
    { id: 19, name: "Yellow Diving Mask", price: 799, image: "yellowdive.jpg" }
  ],
  souvenir:[
    { id: 20, name: "Palm Tree Key Chain", price: 149, image: "palmtree.jpg" },
    { id: 21, name: "Starfish Candle Holder", price: 199, image: "starfish.jpg" },
    { id: 22, name: "Pink Shell Key Chain", price: 149, image: "pinkkey.jpg" }
  ]
};

let allProducts = JSON.parse(localStorage.getItem("allProducts")) || defaultProducts;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function findProductById(id) {
  for (let category in allProducts) {
    let product = allProducts[category].find(p => p.id === id);
    if (product) return product;
  }
  return null;
}

function renderProducts(filtered = null) {
  let container = document.getElementById("productsContainer");
  if (!container) return;

  container.innerHTML = "";
  const productsToRender = filtered || allProducts;

  const categories = {
    women: "Women's section",
    men: "Men's section",
    hats: "Hats",
    glasses: "Sunglasses",
    surf: "Surfing Boards",
    diving: "Diving Masks",
    souvenir: "Souvenirs"
  };

  for (let category in productsToRender) {
    if (!productsToRender[category].length) continue;

    let sectionTitle = document.createElement("h3");
    sectionTitle.className = "mt-4 mb-3";
    sectionTitle.style = "background: linear-gradient(to bottom, #0077b6, rgb(28, 184, 245)); background-clip: text; color: transparent; font-size: 40px; font-weight: bold;";
    sectionTitle.textContent = categories[category];
    container.appendChild(sectionTitle);

    let row = document.createElement("div");
    row.className = "row";

    productsToRender[category].forEach((p) => {
      let card = document.createElement("div");
      card.className = "col-md-4 mb-3";
      card.innerHTML = `
        <div class="card product-card h-100">
          <img src="${p.image}" class="card-img-top" style="width:100%;" alt="${p.name}">
          <div class="card-body text-center py-5">
            <h5 class="card-title" style="background: linear-gradient(to bottom, #0077b6, rgb(28, 184, 245)); background-clip: text; color: transparent;">${p.name}</h5>
            <p class="card-text fw-bold" style="color: rgb(58, 58, 58);">${p.price} EGP</p>
            <button class="btn btn-sm" style="background:linear-gradient(to bottom,#0077b6,rgb(28, 184, 245)); color:white; border:none;" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="btn btn-sm" style="background:linear-gradient(to top,rgb(223, 148, 7),rgb(252, 85, 2)); color:white; border:none;" onclick="removeProduct(${p.id})">Remove</button>
          </div>
        </div>
      `;
      row.appendChild(card);
    });

    container.appendChild(row);
  }
}

function addToCart(id) {
  let product = findProductById(id);
  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  Swal.fire({
    icon: 'success',
    title: 'Added!',
    text: `${product.name} has been added to your cart.`,
    timer: 1500,
    showConfirmButton: false
  });
}

function removeProduct(id) {
  for (let category in allProducts) {
    let index = allProducts[category].findIndex(p => p.id === id);
    if (index !== -1) {
      let removedProduct = allProducts[category][index];

      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
          allProducts[category].splice(index, 1);
          localStorage.setItem("allProducts", JSON.stringify(allProducts));
          renderProducts();
          Swal.fire({
            title: "Deleted!",
            text: `${removedProduct.name} has been removed.`,
            icon: "success",
            timer: 1500,
            showConfirmButton: false
          });
        }
      });

      break;
    }
  }
}

function renderCart() {
  let container = document.getElementById("cartContainer");
  let totalEl = document.getElementById("cartTotal");
  if (!container) return;

  container.innerHTML = "";
  let total = 0;

  cart.forEach((p, index) => {
    total += p.price;
    let card = document.createElement("div");
    card.className = "col-md-4 mb-3";
    card.innerHTML = `
      <div class="card h-100">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">${p.price} EGP</p>
          <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  if (totalEl) totalEl.textContent = total;
}

function removeFromCart(index) {
  let removedProduct = cart[index];

  Swal.fire({
    title: 'Are you sure?',
    text: `Do you want to remove ${removedProduct.name} from your cart?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    cancelButtonText: 'Cancel'
  }).then((result) => {
    if (result.isConfirmed) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();

      Swal.fire({
        title: "Removed!",
        text: `${removedProduct.name} has been removed from your cart.`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", function() {
  if (document.getElementById("productsContainer")) renderProducts();
  if (document.getElementById("cartContainer")) renderCart();

  let addForm = document.getElementById("addProductForm");
  if (addForm) {
    addForm.addEventListener("submit", function(e) {
      e.preventDefault();
      let name = document.getElementById("productName").value;
      let price = document.getElementById("productPrice").value;
      let image = document.getElementById("productImage").value;
      let category = document.getElementById("productCategory").value;
      if (!name || !price || !image) {
        Swal.fire("Error", "Please fill all fields!", "error");
        return;
      }
      let newProduct = {
        id: Date.now(),
        name: name,
        price: parseFloat(price),
        image: image
      };

      allProducts[category].push(newProduct);
      localStorage.setItem("allProducts", JSON.stringify(allProducts));
      Swal.fire("Success", "Product added successfully!", "success");
      addForm.reset();
      renderProducts();
    });
  }
});

function payCart() {
  if (cart.length === 0) {
    Swal.fire({
      icon: "info",
      title: "Your cart is empty",
      text: "Add some products before proceeding to payment."
    });
    return;
  }

  Swal.fire({
    title: "Proceed to payment?",
    text: `You are about to pay ${cart.reduce((sum, p) => sum + p.price, 0)} EGP.`,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, pay now",
    cancelButtonText: "Cancel"
  }).then((result) => {
    if (result.isConfirmed) {
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();

      Swal.fire({
        icon: "success",
        title: "Payment successful!",
        text: "Thank you for your purchase.",
        timer: 2000,
        showConfirmButton: false
      });
    }
  });
}

function saveMessage() {
  const name = document.querySelector('.contact-form input[type="text"]').value;
  const email = document.querySelector('.contact-form input[type="email"]').value;
  const message = document.querySelector('.contact-form textarea').value;

  if (name === "" || email === "" || message === "") {
    Swal.fire({
      title: "Error!",
      text: "Please fill in all fields.",
      icon: "error",
      confirmButtonText: "OK"
    });
    return;
  }

  const contactData = {
    name: name,
    email: email,
    message: message,
    time: new Date().toLocaleString()
  };

  let savedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
  savedContacts.push(contactData);
  localStorage.setItem("contacts", JSON.stringify(savedContacts));

  Swal.fire({
    title: "Message Sent!",
    text: "Your message has been saved successfully.",
    icon: "success",
    confirmButtonText: "Great!"
  });

  document.querySelector('.contact-form form').reset();
}

document.addEventListener("DOMContentLoaded", function () {
  const subscribeBtn = document.getElementById("subscribeBtn");
  const emailInput = document.getElementById("newsletterEmail");

  if (subscribeBtn) {
    subscribeBtn.onclick = function () {
      const email = emailInput.value.trim();

      if (email) {
        let emails = JSON.parse(localStorage.getItem("newsletterEmails")) || [];
        emails.push(email);
        localStorage.setItem("newsletterEmails", JSON.stringify(emails));

        Swal.fire({
          title: "Subscribed!",
          text: "You have successfully subscribed to our newsletter.",
          icon: "success",
          timer: 3000,
          showConfirmButton: true
        });

        emailInput.value = "";
      }
    };
  }
});

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

if (loginTab && signupTab) {
  loginTab.addEventListener("click", function (e) {
    e.preventDefault();
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
  });

  signupTab.addEventListener("click", function (e) {
    e.preventDefault();
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (name && email && password) {
      const user = { name, email, password };
      localStorage.setItem("user_" + email, JSON.stringify(user));

      Swal.fire("Account Created!", "Welcome to Sea Shora.", "success")
        .then(() => {
          signupForm.reset();
          loginTab.click();
        });
    } else {
      Swal.fire("Error", "Please fill all fields.", "error");
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (email && password) {
      const userData = localStorage.getItem("user_" + email);

      if (userData) {
        const user = JSON.parse(userData);

        if (user.password === password) {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("userEmail", email);

          const redirectTo = localStorage.getItem("redirectAfterLogin") || "index.html";
          localStorage.removeItem("redirectAfterLogin");

          Swal.fire("Welcome!", "You are logged in successfully.", "success")
            .then(() => {
              window.location.href = redirectTo;
            });
        } else {
          Swal.fire("Error", "Wrong information. Please try again.", "error");
        }
      } else {
        Swal.fire("Error", "Wrong information. Please try again.", "error");
      }
    } else {
      Swal.fire("Error", "Please enter valid email and password.", "error");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!localStorage.getItem("isLoggedIn") && href !== "index.html" && href !== "login.html") {
        e.preventDefault();
        Swal.fire({
          icon: "warning",
          title: "Login Required",
          text: "Please login or signup to continue.",
        }).then(() => {
          localStorage.setItem("redirectAfterLogin", href);
          window.location.href = "login.html";
        });
      }
    });
  });

  const protectedElements = document.querySelectorAll(".shop-now, .swiper-slide a");

  protectedElements.forEach(el => {
    el.addEventListener("click", function (e) {
      const href = "products.html";
      if (!localStorage.getItem("isLoggedIn")) {
        e.preventDefault();
        Swal.fire({
          icon: "warning",
          title: "Login Required",
          text: "Please login or signup to continue.",
        }).then(() => {
          localStorage.setItem("redirectAfterLogin", href);
          window.location.href = "login.html";
        });
      }
    });
  });

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn && localStorage.getItem("isLoggedIn")) {
    logoutBtn.textContent = "Logout";
    logoutBtn.classList.remove("text-danger");

    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();

      Swal.fire({
        title: "Are you sure?",
        text: "You will be logged out.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, logout",
        cancelButtonText: "Cancel"
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("userEmail");
          Swal.fire("Logged out", "See you soon!", "success")
            .then(() => window.location.href = "index.html");
        }
      });
    });
  }
});

const searchInput = document.getElementById("productSearch");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();

    let filteredProducts = {};
    for (let category in allProducts) {
      filteredProducts[category] = allProducts[category].filter(p =>
        p.name.toLowerCase().includes(query)
      );
    }

    renderProducts(filteredProducts);
  });
}

function renderProducts(filtered = null) {
  let container = document.getElementById("productsContainer");
  if (!container) return;

  container.innerHTML = "";
  const productsToRender = filtered || allProducts;

  const categories = {
    women: "Women's section",
    men: "Men's section",
    hats: "Hats",
    glasses: "Sunglasses",
    surf: "Surfing Boards",
    diving: "Diving Masks",
    souvenir: "Souvenirs"
  };

  for (let category in productsToRender) {
    if (!productsToRender[category].length) continue;

    let sectionTitle = document.createElement("h3");
    sectionTitle.className = "mt-4 mb-3";
    sectionTitle.style = "background: linear-gradient(to bottom, #0077b6, rgb(28, 184, 245)); background-clip: text; color: transparent; font-size: 40px; font-weight: bold;";
    sectionTitle.textContent = categories[category];
    container.appendChild(sectionTitle);

    let row = document.createElement("div");
    row.className = "row";

    productsToRender[category].forEach((p) => {
      let card = document.createElement("div");
      card.className = "col-md-4 mb-3";
      card.innerHTML = `
        <div class="card product-card h-100">
          <img src="${p.image}" class="card-img-top" style="width:100%;" alt="${p.name}">
          <div class="card-body text-center py-5">
            <h5 class="card-title" style="background: linear-gradient(to bottom, #0077b6, rgb(28, 184, 245)); background-clip: text; color: transparent;">${p.name}</h5>
            <p class="card-text fw-bold" style="color: rgb(58, 58, 58);">${p.price} EGP</p>
            <button class="btn btn-sm" style="background:linear-gradient(to bottom,#0077b6,rgb(28, 184, 245)); color:white; border:none;" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="btn btn-sm" style="background:linear-gradient(to top,rgb(223, 148, 7),rgb(252, 85, 2)); color:white; border:none;" onclick="removeProduct(${p.id})">Remove</button>
          </div>
        </div>
      `;
      row.appendChild(card);
    });

    container.appendChild(row);
  }
}

