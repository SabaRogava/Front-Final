document.addEventListener("DOMContentLoaded", function () {
  // cookies
  const cookieNotification = document.getElementById("cookieNotification");
  const acceptCookies = document.getElementById("acceptCookies");
  const declineCookies = document.getElementById("declineCookies");

  let cookiePreference = null;
  setTimeout(() => {
    if (!cookiePreference) {
      cookieNotification.classList.add("show");
    }
  }, 1000);

  acceptCookies.addEventListener("click", function () {
    cookiePreference = "accepted";
    cookieNotification.classList.remove("show");
  });

  declineCookies.addEventListener("click", function () {
    cookiePreference = "declined";
    cookieNotification.classList.remove("show");
  });

  // burger menu toggle
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");

  burger.addEventListener("click", function () {
    burger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach((link) =>
    link.addEventListener("click", function () {
      burger.classList.remove("active");
      navMenu.classList.remove("active");
    })
  );

  // header background on scroll
  const header = document.getElementById("mainHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 100);
  });

  // scroll to top button
  const scrollToTopBtn = document.getElementById("scrollToTop");
  window.addEventListener("scroll", () => {
    scrollToTopBtn.classList.toggle("show", window.scrollY > 300);
  });
  scrollToTopBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  // scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animated");
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document
    .querySelectorAll(".animate-on-scroll")
    .forEach((el) => observer.observe(el));

  // smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // modal functionality
  const modal = document.getElementById("authModal");
  const openModalBtn = document.getElementById("openModal");
  const closeModalBtn = document.getElementById("closeModal");
  const authTabs = document.querySelectorAll(".auth-tab");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  openModalBtn.addEventListener("click", () => {
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });

  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    document.body.style.overflow = "auto";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      document.body.style.overflow = "auto";
    }
  });

  // auth
  authTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const targetTab = this.dataset.tab;
      authTabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      loginForm.classList.toggle("hidden", targetTab !== "login");
      registerForm.classList.toggle("hidden", targetTab === "login");
    });
  });

  // password toggle
  document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", function () {
      const passwordInput = document.getElementById(this.dataset.target);
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      this.textContent = isPassword ? "show" : "show";
    });
  });

  // form validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  const nameRegex = /^[a-zA-Z\s]+$/;

  function showError(input, message) {
    const formGroup = input.closest(".form-group");
    formGroup.classList.add("error");
    const errorMessage = formGroup.querySelector(".error-message");
    if (errorMessage) errorMessage.textContent = message;
  }

  function clearError(input) {
    const formGroup = input.closest(".form-group");
    formGroup.classList.remove("error");
    const errorMessage = formGroup.querySelector(".error-message");
    if (errorMessage) errorMessage.textContent = "";
  }

  function validateField(input) {
    const value = input.value.trim();

    if (input.hasAttribute("required") && value === "") {
      showError(input, "This field is required");
      return false;
    }
    if (input.type === "email" && value && !emailRegex.test(value)) {
      showError(input, "Please enter a valid email address");
      return false;
    }
    if (input.name === "password" && value && input.closest("#registerForm")) {
      if (!passwordRegex.test(value)) {
        showError(
          input,
          "Password must be at least 8 characters with uppercase, lowercase, and number"
        );
        return false;
      }
    }
    if (input.name === "confirmPassword" && value) {
      if (value !== document.getElementById("regPassword").value) {
        showError(input, "Passwords do not match");
        return false;
      }
    }
    if (input.type === "tel" && value && !phoneRegex.test(value)) {
      showError(input, "Please enter a valid phone number");
      return false;
    }
    if (input.name === "name" && value && !nameRegex.test(value)) {
      showError(input, "Name should contain only letters and spaces");
      return false;
    }
    if (
      input.type === "checkbox" &&
      input.hasAttribute("required") &&
      !input.checked
    ) {
      showError(input, "You must agree to continue");
      return false;
    }

    clearError(input);
    return true;
  }

  document
    .querySelectorAll(".form-group input, .form-group textarea")
    .forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.closest(".form-group").classList.contains("error"))
          validateField(input);
      });
    });

  // login form
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;
    this.querySelectorAll("input[required]").forEach((input) => {
      if (!validateField(input)) isValid = false;
    });
    if (isValid) {
      sessionStorage.setItem(
        "userLogin",
        JSON.stringify({
          email: document.getElementById("loginEmail").value,
          timestamp: new Date().toISOString(),
        })
      );
      alert("Login successful! Welcome back.");
      modal.classList.remove("show");
      document.body.style.overflow = "auto";
      this.reset();
    }
  });

  // register form
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;
    this.querySelectorAll("input[required]").forEach((input) => {
      if (!validateField(input)) isValid = false;
    });
    if (isValid) {
      localStorage.setItem(
        "userData",
        JSON.stringify({
          name: document.getElementById("regName").value,
          email: document.getElementById("regEmail").value,
          registeredAt: new Date().toISOString(),
        })
      );
      alert(
        `Registration successful! Welcome, ${
          document.getElementById("regName").value
        }!`
      );
      modal.classList.remove("show");
      document.body.style.overflow = "auto";
      this.reset();
    }
  });

  // contact form
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;
    this.querySelectorAll("input[required], textarea[required]").forEach(
      (input) => {
        if (!validateField(input)) isValid = false;
      }
    );
    if (isValid) {
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
        timestamp: new Date().toISOString(),
      };
      const existingMessages =
        JSON.parse(localStorage.getItem("contactMessages")) || [];
      existingMessages.push(formData);
      localStorage.setItem("contactMessages", JSON.stringify(existingMessages));
      alert("Thank you for contacting us! We will get back to you soon.");
      this.reset();
    }
  });

  // newsletter form
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    if (emailRegex.test(email)) {
      const subscribers =
        JSON.parse(localStorage.getItem("newsletterSubscribers")) || [];
      if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem(
          "newsletterSubscribers",
          JSON.stringify(subscribers)
        );
        alert("Thank you for subscribing to our newsletter!");
      } else {
        alert("You are already subscribed!");
      }
      this.reset();
    } else {
      alert("Please enter a valid email address");
    }
  });

  // fetch and display products
  const productsGrid = document.getElementById("productsGrid");
  let allProducts = [];

  async function fetchProducts() {
    try {
      productsGrid.innerHTML = '<div class="loading">Loading products...</div>';
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/photos?_limit=12"
      );
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      const categories = ["men", "women", "kids", "accessories"];
      allProducts = data.map((item, index) => ({
        id: item.id,
        title: item.title.substring(0, 30) + "...",
        category: categories[index % 4],
        price: (Math.random() * 100 + 20).toFixed(2),
        oldPrice: (Math.random() * 150 + 50).toFixed(2),
        image: item.thumbnailUrl,
        rating: (Math.random() * 2 + 3).toFixed(1),
      }));
      displayProducts(allProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      productsGrid.innerHTML = `
          <div class="loading">
            Failed to load products. Please try again later.
            <br><br>
            <button onclick="location.reload()" class="btn-primary">Retry</button>
          </div>`;
    }
  }

  function displayProducts(products) {
    if (products.length === 0) {
      productsGrid.innerHTML = '<div class="loading">No products found.</div>';
      return;
    }

    productsGrid.innerHTML = products
      .map(
        (product) => `
        <article class="product-card" data-category="${product.category}">
          <div class="product-image">
            <div class="product-badge">New</div>
            <img src="${product.image}" alt="${product.title}" />
          </div>

          <div class="product-info">
            <div class="product-category">${capitalizeFirst(
              product.category
            )}</div>
            <h3 class="product-title">${product.title}</h3>

            <div class="product-price">
              <span class="price">$${product.price}</span>
              <span class="old-price">$${product.oldPrice}</span>
            </div>

            <div class="product-rating">
              <span class="stars">⭐⭐⭐⭐⭐</span>
              <span>(${product.rating})</span>
            </div>

            <button class="add-to-cart" onclick="addToCart(${product.id})">
              Add to Cart
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function getCategoryIcon(category) {
    return { men, women, kids, accessories }[category] || "🛍️";
  }

  function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // filter products
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", function () {
      document
        .querySelectorAll(".filter-btn")
        .forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");
      displayProducts(
        this.dataset.filter === "all"
          ? allProducts
          : allProducts.filter((p) => p.category === this.dataset.filter)
      );
    });
  });

  // category card click
  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", function () {
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const filterBtn = document.querySelector(
          `[data-filter="${this.dataset.category}"]`
        );
        if (filterBtn) filterBtn.click();
      }, 500);
    });
  });

  fetchProducts();
});
