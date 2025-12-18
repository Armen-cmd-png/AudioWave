// script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("Script loaded successfully!");

  // Mobile Menu
  const burgerMenu = document.getElementById("burgerMenu");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  burgerMenu.addEventListener("click", function () {
    mobileMenu.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  closeMenu.addEventListener("click", function () {
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  window.addEventListener("click", function (event) {
    if (
      !mobileMenu.contains(event.target) &&
      !burgerMenu.contains(event.target)
    ) {
      mobileMenu.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });

  // Modals
  const loginModal = document.getElementById("loginModal");
  const cartModal = document.getElementById("cartModal");
  const openLoginModal = document.getElementById("openLoginModal");
  const cartIcon = document.querySelector(".cart-icon");
  const closeModalButtons = document.querySelectorAll(".close-modal");
  const switchFormButtons = document.querySelectorAll(".switch-form");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const mobileCart = document.getElementById("mobileCart");
  const mobileLogin = document.getElementById("mobileLogin");

  openLoginModal.addEventListener("click", function (e) {
    e.preventDefault();
    loginModal.classList.add("active");
    showForm("login");
    document.body.style.overflow = "hidden";
  });

  cartIcon.addEventListener("click", function () {
    cartModal.classList.add("active");
    updateCart();
    document.body.style.overflow = "hidden";
  });

  mobileCart.addEventListener("click", function () {
    cartModal.classList.add("active");
    mobileMenu.classList.remove("active");
    updateCart();
    document.body.style.overflow = "hidden";
  });

  mobileLogin.addEventListener("click", function () {
    loginModal.classList.add("active");
    showForm("login");
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "hidden";
  });

  closeModalButtons.forEach((button) => {
    button.addEventListener("click", function () {
      loginModal.classList.remove("active");
      cartModal.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });

  window.addEventListener("click", function (event) {
    if (event.target === loginModal) {
      loginModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
    if (event.target === cartModal) {
      cartModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });

  switchFormButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const formToShow = this.getAttribute("data-form");
      showForm(formToShow);
    });
  });

  function showForm(formName) {
    if (formName === "login") {
      loginForm.classList.add("active");
      registerForm.classList.remove("active");
    } else {
      loginForm.classList.remove("active");
      registerForm.classList.add("active");
    }
  }

  // Form Handling
  const loginFormElement = document.querySelector(".loginFormElement");
  const registerFormElement = document.getElementById("registerFormElement");

  loginFormElement.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    alert("Login successful");
    loginModal.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  registerFormElement.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (!terms) {
      alert("Please agree to the terms and conditions");
      return;
    }

    alert("Registration successful");
    showForm("login");
  });

  // Cart System
  let cartItems = [];
  let cartTotal = 0;
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotalPrice = document.getElementById("cartTotalPrice");
  const cartCounters = document.querySelectorAll(
    ".cart-icon p, .mobile-cart p"
  );

  const products = [
    { id: 1, name: "JBL Turbo Pro 3", price: 243, image: "product/p1.webp" },
    { id: 2, name: "AirPods Pro 3", price: 300, image: "product/p2.jpg" },
    { id: 3, name: "Beats Studio Buds", price: 155, image: "product/p3.jpg" },
    { id: 4, name: "JBL Tune 670NC", price: 55.6, image: "product/p4.webp" },
    { id: 5, name: "JBL Quantum ONE", price: 330, image: "product/p5.webp" },
    {
      id: 6,
      name: "JBL Quantum 910X Wireless",
      price: 340.45,
      image: "product/p6.webp",
    },
    { id: 7, name: "RAZER KRAKEN V4", price: 210, image: "product/p7.webp" },
    {
      id: 8,
      name: "RAZER KRAKEN KITTY V3 X",
      price: 125.3,
      image: "product/p8.webp",
    },
    { id: 9, name: "Hesh® ANC", price: 100, image: "product/p9.webp" },
  ];

  // Գլոբալ ֆունկցիա որոնման արդյունքների համար
  window.addToCart = function (productId, quantity = 1) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({ ...product, quantity: quantity });
    }

    updateCart();

    const currentLang =
      languageSelect.value || localStorage.getItem("preferredLanguage") || "en";
    const productName = product.name;

    let message = "";
    if (currentLang === "en") {
      message = `${productName} added to cart!`;
    } else if (currentLang === "ru") {
      message = `${productName} добавлен в корзину!`;
    } else if (currentLang === "hy") {
      message = `${productName} ավելացված է զամբյուղում!`;
    }

    showNotification(message);
  };

  function removeFromCart(productId) {
    cartItems = cartItems.filter((item) => item.id !== productId);
    updateCart();
  }

  function updateQuantity(productId, newQuantity) {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      if (newQuantity < 1) {
        removeFromCart(productId);
      } else {
        item.quantity = newQuantity;
        updateCart();
      }
    }
  }

  function updateCart() {
    cartTotal = cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    cartCounters.forEach((counter) => {
      counter.textContent = `${totalItems} Items Added`;
    });

    cartTotalPrice.textContent = `${cartTotal.toFixed(2)} $`;

    renderCartItems();
    saveCartToStorage();
  }

  function renderCartItems() {
    if (cartItems.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart-message">
          <i class="fas fa-shopping-basket"></i>
          <p data-18n="cart_empty">Your cart is empty</p>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = cartItems
      .map(
        (item) => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p>Price: $${item.price.toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="quantity-btn minus">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn plus">+</button>
          </div>
        </div>
        <div class="cart-item-total">
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
          <button class="remove-item">Remove</button>
        </div>
      </div>
    `
      )
      .join("");

    // Event listeners for cart items
    document.querySelectorAll(".quantity-btn.minus").forEach((btn) => {
      btn.addEventListener("click", function () {
        const cartItem = this.closest(".cart-item");
        const productId = parseInt(cartItem.getAttribute("data-id"));
        const item = cartItems.find((item) => item.id === productId);
        if (item) updateQuantity(productId, item.quantity - 1);
      });
    });

    document.querySelectorAll(".quantity-btn.plus").forEach((btn) => {
      btn.addEventListener("click", function () {
        const cartItem = this.closest(".cart-item");
        const productId = parseInt(cartItem.getAttribute("data-id"));
        const item = cartItems.find((item) => item.id === productId);
        if (item) updateQuantity(productId, item.quantity + 1);
      });
    });

    document.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", function () {
        const cartItem = this.closest(".cart-item");
        const productId = parseInt(cartItem.getAttribute("data-id"));
        removeFromCart(productId);
      });
    });
  }

  function saveCartToStorage() {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }

  function loadCartFromStorage() {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      cartItems = JSON.parse(savedCart);
      updateCart();
    }
  }

  document
    .querySelector(".btn-checkout")
    .addEventListener("click", function () {
      if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      alert(`Order placed! Total: $${cartTotal.toFixed(2)}`);
      cartItems = [];
      updateCart();
      cartModal.classList.remove("active");
      document.body.style.overflow = "auto";
    });

  // Slider
  function initSlider() {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev-slide");
    const nextBtn = document.querySelector(".next-slide");
    const wrapper = document.querySelector(".sliders-wrapper");

    if (!slides.length || !wrapper) return;

    const totalSlides = slides.length;
    let currentSlide = 0;

    function updateSlider() {
      wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, index) =>
        dot.classList.toggle("active", index === currentSlide)
      );
      updateButtons();
    }

    function updateButtons() {
      if (prevBtn) prevBtn.disabled = currentSlide === 0;
      if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
    }

    function nextSlide() {
      if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlider();
      }
    }

    function prevSlide() {
      if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", prevSlide);
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        currentSlide = index;
        updateSlider();
      });
    });

    let slideInterval = setInterval(nextSlide, 5000);
    wrapper.addEventListener("mouseenter", () => clearInterval(slideInterval));
    wrapper.addEventListener(
      "mouseleave",
      () => (slideInterval = setInterval(nextSlide, 5000))
    );

    let startX = 0;
    wrapper.addEventListener(
      "touchstart",
      (e) => (startX = e.touches[0].clientX)
    );
    wrapper.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const threshold = 50;
      const diff = startX - endX;
      if (Math.abs(diff) > threshold) diff > 0 ? nextSlide() : prevSlide();
    });

    updateSlider();
    window.addEventListener("resize", updateSlider);
  }

  // Add to Cart Buttons
  function initAddToCartButtons() {
    document.querySelectorAll(".add-to-cart button").forEach((button) => {
      button.addEventListener("click", function () {
        const productId = parseInt(this.getAttribute("data-product-id"));
        const currentLang =
          languageSelect.value ||
          localStorage.getItem("preferredLanguage") ||
          "en";
        const originalText =
          this.getAttribute("data-original-text") || this.textContent;
        const addedText =
          currentLang === "en"
            ? "Added!"
            : currentLang === "ru"
            ? "Добавлено!"
            : "Ավելացված է!";

        this.textContent = addedText;
        this.style.backgroundColor = "#0da271";

        setTimeout(() => {
          this.textContent = originalText;
          this.style.backgroundColor = "";
        }, 1500);

        addToCart(productId, 1);
      });
    });
  }

  // Notification
  function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;

    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: var(--primary-color);
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
      max-width: 300px;
      font-family: 'Montserrat', sans-serif;
      font-weight: 500;
    `;

    if (!document.querySelector("#notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  }

  // Language System
  const languageSelect = document.getElementById("languageSelect");
  const mobileLanguageSelect = document.getElementById("mobileLanguageSelect");
  const backToTopBtn = document.getElementById("backToTop");

  const translations = {
    en: {
      items_added: "Items Added",
      login_sign_up: "Login or Sign Up",
      features: "Features",
      Products: "Products",
      blog: "Blog",
      about: "About",
      login_title: "Login",
      email: "Email",
      password: "Password",
      remember_me: "Remember Me",
      login_button: "Login",
      no_account: "No account?",
      register_link: "Register",
      register_title: "Register",
      name: "Name",
      confirm_password: "Repeat password",
      agree_terms: "I agree with terms and conditions",
      register_button: "Register",
      have_account: "Already have an account?",
      login_link: "Login",
      your_cart: "Your cart",
      cart_empty: "Your cart is empty",
      total: "Total",
      checkout: "Place an order",
      discover_products: "Discover Our Latest Products",
      banner_text:
        "Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a product",
      buy_now: "Buy Now",
      top_sellers: "Top Sellers",
      add_to_cart: "Add to cart",
      beats_studio_buds: "Beats Studio Buds",
      jbl_tune_670nc: "JBL Tune 670NC",
      jbl_quantum_one: "JBL Quantum ONE",
      jbl_quantum_910x: "JBL Quantum 910X Wireless",
      razer_kraken_v4: "RAZER KRAKEN V4",
      razer_kitty_v3: "RAZER KRAKEN KITTY V3 X",
      hesh_anc: "Hesh® ANC",
      special_offers: "Special Offers",
      summer_sale: "Summer Sale",
      summer_sale_desc: "Up to 20% off on selected items",
      free_shipping_offer: "Free Shipping",
      free_shipping_offer_desc: "On orders over $100",
      shop_now: "Shop Now",
      learn_more: "Learn More",
      free: "Free",
      why_choose_us: "Why Choose Us",
      free_shipping: "Free Shipping",
      free_shipping_desc: "Free worldwide shipping on all orders",
      warranty: "2-Year Warranty",
      warranty_desc: "Every product comes with warranty",
      support: "Support 24/7",
      support_desc: "Round-the-clock customer support",
      return_policy: "30-Day Return",
      return_desc: "Easy return policy within 30 days",
      latest_blog: "Latest from Blog",
      blog_title_1: "How to Choose the Right Headphones",
      blog_desc_1: "Complete guide for selecting perfect headphones...",
      blog_title_2: "Wireless vs Wired Headphones",
      blog_desc_2: "Pros and cons of each type...",
      read_more: "Read More",
      about_us: "About Us",
      about_desc:
        "We are passionate about providing the best audio experience. Our mission is to deliver premium quality headphones with exceptional customer service.",
      about_desc_2:
        "With years of experience in the audio industry, we carefully select each product to ensure it meets our high standards of quality and performance.",
      learn_more_about: "Learn More About Us",
      stay_updated: "Stay Updated",
      subscribe_text: "Subscribe to get special offers and news",
      email_placeholder: "Your email",
      subscribe: "Subscribe",
      contact_us: "Contact Us",
      address: "Address",
      full_address: "123 Street, Yerevan, Armenia",
      phone: "Phone",
      name_placeholder: "Name",
      message_placeholder: "Message",
      send_message: "Send Message",
      footer_description:
        "Best headphones shop with premium quality products and excellent service.",
      quick_links: "Quick Links",
      home: "Home",
      contact: "Contact",
      categories: "Categories",
      wireless_headphones: "Wireless Headphones",
      gaming_headphones: "Gaming Headphones",
      noise_cancelling: "Noise Cancelling",
      sports_earphones: "Sports Earphones",
      accessories: "Accessories",
      contact_info: "Contact Info",
      all_rights_reserved: "All rights reserved.",
      privacy_policy: "Privacy Policy",
      terms_conditions: "Terms & Conditions",
    },
    ru: {
      items_added: "Добавлено товаров",
      login_sign_up: "Вход или Регистрация",
      features: "Особенности",
      Products: "Товары",
      blog: "Блог",
      about: "О нас",
      login_title: "Вход",
      email: "Электронная почта",
      password: "Пароль",
      remember_me: "Запомнить меня",
      login_button: "Войти",
      no_account: "Нет аккаунта?",
      register_link: "Зарегистрироваться",
      register_title: "Регистрация",
      name: "Имя",
      confirm_password: "Повторите пароль",
      agree_terms: "Я согласен с условиями",
      register_button: "Зарегистрироваться",
      have_account: "Уже есть аккаунт?",
      login_link: "Войти",
      your_cart: "Ваша корзина",
      cart_empty: "Ваша корзина пуста",
      total: "Итого",
      checkout: "Оформить заказ",
      discover_products: "Откройте для себя наши новые продукты",
      banner_text:
        "Lorem ipsum - это текст-заполнитель, обычно используемый для демонстрации визуальной формы продукта",
      buy_now: "Купить сейчас",
      top_sellers: "Лидеры продаж",
      add_to_cart: "Добавить в корзину",
      beats_studio_buds: "Beats Studio Buds",
      jbl_tune_670nc: "JBL Tune 670NC",
      jbl_quantum_one: "JBL Quantum ONE",
      jbl_quantum_910x: "JBL Quantum 910X Wireless",
      razer_kraken_v4: "RAZER KRAKEN V4",
      razer_kitty_v3: "RAZER KRAKEN KITTY V3 X",
      hesh_anc: "Hesh® ANC",
      special_offers: "Специальные предложения",
      summer_sale: "Летняя распродажа",
      summer_sale_desc: "Скидки до 20% на выбранные товары",
      free_shipping_offer: "Бесплатная доставка",
      free_shipping_offer_desc: "При заказах от $100",
      shop_now: "Купить сейчас",
      learn_more: "Подробнее",
      free: "Бесплатно",
      why_choose_us: "Почему выбирают нас",
      free_shipping: "Бесплатная доставка",
      free_shipping_desc: "Бесплатная доставка по всему миру на все заказы",
      warranty: "2-летняя гарантия",
      warranty_desc: "Каждый товар поставляется с гарантией",
      support: "Поддержка 24/7",
      support_desc: "Круглосуточная поддержка клиентов",
      return_policy: "30-дневный возврат",
      return_desc: "Легкая политика возврата в течение 30 дней",
      latest_blog: "Последнее из блога",
      blog_title_1: "Как выбрать правильные наушники",
      blog_desc_1: "Полное руководство по выбору идеальных наушников...",
      blog_title_2: "Беспроводные vs проводные наушники",
      blog_desc_2: "Плюсы и минусы каждого типа...",
      read_more: "Читать далее",
      about_us: "О нас",
      about_desc:
        "Мы стремимся предоставить лучший аудио опыт. Наша миссия - поставлять наушники премиум-класса с исключительным обслуживанием клиентов.",
      about_desc_2:
        "Благодаря многолетнему опыту в аудиоиндустрии мы тщательно отбираем каждый продукт, чтобы обеспечить его соответствие нашим высоким стандартам качества и производительности.",
      learn_more_about: "Узнать больше о нас",
      stay_updated: "Будьте в курсе",
      subscribe_text:
        "Подпишитесь, чтобы получать специальные предложения и новости",
      email_placeholder: "Ваш email",
      subscribe: "Подписаться",
      contact_us: "Связаться с нами",
      address: "Адрес",
      full_address: "Улица 123, Ереван, Армения",
      phone: "Телефон",
      name_placeholder: "Имя",
      message_placeholder: "Сообщение",
      send_message: "Отправить сообщение",
      footer_description:
        "Лучший магазин наушников с продуктами премиум-класса и отличным обслуживанием.",
      quick_links: "Быстрые ссылки",
      home: "Главная",
      contact: "Контакты",
      categories: "Категории",
      wireless_headphones: "Беспроводные наушники",
      gaming_headphones: "Игровые наушники",
      noise_cancelling: "С шумоподавлением",
      sports_earphones: "Спортивные наушники",
      accessories: "Аксессуары",
      contact_info: "Контактная информация",
      all_rights_reserved: "Все права защищены.",
      privacy_policy: "Политика конфиденциальности",
      terms_conditions: "Условия и положения",
    },
    hy: {
      items_added: "Ավելացված ապրանքներ",
      login_sign_up: "Մուտք կամ Գրանցում",
      features: "Հատկություններ",
      Products: "Ապրանքներ",
      blog: "Բլոգ",
      about: "Մեր մասին",
      login_title: "Մուտք",
      email: "Էլ․ փոստ",
      password: "Գաղտնաբառ",
      remember_me: "Հիշել ինձ",
      login_button: "Մուտք",
      no_account: "Չունեք հաշիվ?",
      register_link: "Գրանցվել",
      register_title: "Գրանցում",
      name: "Անուն",
      confirm_password: "Կրկնել գաղտնաբառը",
      agree_terms: "Ես համաձայն եմ պայմաններին",
      register_button: "Գրանցվել",
      have_account: "Արդեն ունեք հաշիվ?",
      login_link: "Մուտք",
      your_cart: "Ձեր զամբյուղը",
      cart_empty: "Ձեր զամբյուղը դատարկ է",
      total: "Ընդհանուր",
      checkout: "Կատարել պատվեր",
      discover_products: "Բացահայտեք մեր նոր ապրանքները",
      banner_text:
        "Lorem ipsum-ը հանդիսանում է պլեյսհոլդեր տեքստ, որը սովորաբար օգտագործվում է արտադրանքի տեսողական ձևը ցուցադրելու համար",
      buy_now: "Գնել հիմա",
      top_sellers: "Թոփ վաճառվողներ",
      add_to_cart: "Ավելացնել զամբյուղում",
      beats_studio_buds: "Beats Studio Buds",
      jbl_tune_670nc: "JBL Tune 670NC",
      jbl_quantum_one: "JBL Quantum ONE",
      jbl_quantum_910x: "JBL Quantum 910X Wireless",
      razer_kraken_v4: "RAZER KRAKEN V4",
      razer_kitty_v3: "RAZER KRAKEN KITTY V3 X",
      hesh_anc: "Hesh® ANC",
      special_offers: "Հատուկ առաջարկներ",
      summer_sale: "Ամառային զեղչեր",
      summer_sale_desc: "Մինչև 20% զեղչ ընտրված ապրանքների վրա",
      free_shipping_offer: "Անվճար առաքում",
      free_shipping_offer_desc: "$100-ից ավելի պատվերների դեպքում",
      shop_now: "Գնել հիմա",
      learn_more: "Իմանալ ավելին",
      free: "Անվճար",
      why_choose_us: "Ինչու՞ ընտրել մեզ",
      free_shipping: "Անվճար առաքում",
      free_shipping_desc: "Անվճար ամբողջ աշխարհով մեկ բոլոր պատվերների համար",
      warranty: "2 տարվա երաշխիք",
      warranty_desc: "Յուրաքանչյուր ապրանք ունի երաշխիք",
      support: "Աջակցություն 24/7",
      support_desc: "Օրվա 24 ժամը սպասարկում",
      return_policy: "30-օրյա վերադարձ",
      return_desc: "Հեշտ վերադարձի քաղաքականություն 30 օրվա ընթացքում",
      latest_blog: "Բլոգից վերջինը",
      blog_title_1: "Ինչպե՞ս ընտրել ճիշտ ականջակալները",
      blog_desc_1: "Կատարյալ ականջակալներ ընտրելու ամբողջական ուղեցույց...",
      blog_title_2: "Անլար vs լարային ականջակալներ",
      blog_desc_2: "Երկու տեսակի առավելություններն ու թերությունները...",
      read_more: "Կարդալ ավելին",
      about_us: "Մեր մասին",
      about_desc:
        "Մենք նվիրված ենք ապահովել լավագույն աուդիո փորձը: Մեր առաքելությունն է մատուցել բարձրորակ ականջակալներ՝ բացառիկ սպասարկմամբ:",
      about_desc_2:
        "Տարիների փորձով աուդիո արդյունաբերությունում մենք ուշադիր ընտրում ենք յուրաքանչյուր ապրանք՝ ապահովելու համար, որ այն համապատասխանում է որակի և կատարողականի մեր բարձր չափանիշներին:",
      learn_more_about: "Իմանալ ավելին մեր մասին",
      stay_updated: "Մնացեք թարմացված",
      subscribe_text:
        "Բաժանորդագրվեք հատուկ առաջարկներ և նորություններ ստանալու համար",
      email_placeholder: "Ձեր էլ․ փոստը",
      subscribe: "Բաժանորդագրվել",
      contact_us: "Կապ մեզ հետ",
      address: "Հասցե",
      full_address: "Փողոց 123, Երևան, Հայաստան",
      phone: "Հեռախոս",
      name_placeholder: "Անուն",
      message_placeholder: "Հաղորդագրություն",
      send_message: "Ուղարկել հաղորդագրություն",
      footer_description:
        "Լավագույն ականջակալների խանութ՝ բարձրորակ ապրանքներով և գերազանց սպասարկմամբ:",
      quick_links: "Արագ հղումներ",
      home: "Գլխավոր",
      contact: "Կապ",
      categories: "Կատեգորիաներ",
      wireless_headphones: "Անլար ականջակալներ",
      gaming_headphones: "Խաղային ականջակալներ",
      noise_cancelling: "Աղմուկի ճնշում",
      sports_earphones: "Սպորտային ականջակալներ",
      accessories: "Աքսեսուարներ",
      contact_info: "Կոնտակտային տվյալներ",
      all_rights_reserved: "Բոլոր իրավունքները պաշտպանված են:",
      privacy_policy: "Գաղտնիության քաղաքականություն",
      terms_conditions: "Պայմաններ և դրույթներ",
    },
  };

  // Back to Top
  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href.includes("modal") || href.includes("reset"))
        return;
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: "smooth",
        });
        if (window.innerWidth <= 768) {
          mobileMenu.classList.remove("active");
          document.body.style.overflow = "auto";
        }
      }
    });
  });

  // Newsletter
  const subscribeForm = document.querySelector(".subscribe-form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      if (!email || !email.includes("@")) {
        alert("Please enter a valid email address");
        return;
      }
      const currentLang =
        languageSelect.value ||
        localStorage.getItem("preferredLanguage") ||
        "en";
      let message =
        currentLang === "en"
          ? "Thank you for subscribing!"
          : currentLang === "ru"
          ? "Спасибо за подписку!"
          : "Շնորհակալություն բաժանորդագրվելու համար!";
      alert(message);
      this.reset();
    });
  }

  // Contact Form
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector("textarea").value;
      if (!name || !email || !message) {
        alert("Please fill in all fields");
        return;
      }
      if (!email.includes("@")) {
        alert("Please enter a valid email address");
        return;
      }
      const currentLang =
        languageSelect.value ||
        localStorage.getItem("preferredLanguage") ||
        "en";
      let successMessage =
        currentLang === "en"
          ? "Thank you for your message! We will contact you soon."
          : currentLang === "ru"
          ? "Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время."
          : "Շնորհակալություն Ձեր հաղորդագրության համար: Մենք շուտով կկապվենք Ձեզ հետ:";
      alert(successMessage);
      this.reset();
    });
  }

  // Language Functions
  function changeLanguage(lang) {
    document.querySelectorAll("[data-18n]").forEach((element) => {
      const key = element.getAttribute("data-18n");
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });

    const bannerTitle = document.querySelector(".left-side h1");
    const bannerText = document.querySelector(".left-side p");
    const buyButton = document.querySelector(".left-side button");

    if (translations[lang] && translations[lang].discover_products) {
      if (bannerTitle)
        bannerTitle.textContent = translations[lang].discover_products;
    }
    if (translations[lang] && translations[lang].banner_text) {
      if (bannerText) bannerText.textContent = translations[lang].banner_text;
    }
    if (translations[lang] && translations[lang].buy_now) {
      if (buyButton) buyButton.textContent = translations[lang].buy_now;
    }

    localStorage.setItem("preferredLanguage", lang);
  }

  const savedLanguage = localStorage.getItem("preferredLanguage") || "en";
  languageSelect.value = savedLanguage;
  if (mobileLanguageSelect) mobileLanguageSelect.value = savedLanguage;
  changeLanguage(savedLanguage);

  languageSelect.addEventListener("change", function () {
    changeLanguage(this.value);
    if (mobileLanguageSelect) mobileLanguageSelect.value = this.value;
  });

  if (mobileLanguageSelect) {
    mobileLanguageSelect.addEventListener("change", function () {
      changeLanguage(this.value);
      languageSelect.value = this.value;
    });
  }

  // Search Functionality - UPDATED
  const searchInput = document.getElementById("search");
  const searchIcon = document.querySelector(".search-icon i");

  // Create search results container
  function createSearchResultsContainer() {
    if (!document.getElementById("searchResults")) {
      const searchResults = document.createElement("div");
      searchResults.id = "searchResults";
      searchResults.className = "search-results";
      document.body.appendChild(searchResults);
    }
  }

  // Initialize search container on load
  createSearchResultsContainer();

  searchIcon.addEventListener("click", function () {
    if (window.innerWidth <= 768) {
      if (searchInput.style.display === "block") {
        if (searchInput.value.trim()) performSearch(searchInput.value);
        searchInput.style.display = "none";
      } else {
        searchInput.style.display = "block";
        searchInput.focus();
      }
    } else {
      if (searchInput.value.trim()) performSearch(searchInput.value);
    }
  });

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") performSearch(this.value);
  });

  function performSearch(query) {
    if (!query.trim()) {
      // Hide search results if empty query
      const searchResults = document.getElementById("searchResults");
      if (searchResults) {
        searchResults.classList.remove("active");
      }
      return;
    }

    const searchResults = document.getElementById("searchResults");
    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );

    displaySearchResults(filteredProducts, query);

    if (window.innerWidth <= 768) {
      searchInput.style.display = "none";
      searchInput.value = "";
    }
  }

  function displaySearchResults(products, query) {
    const searchResults = document.getElementById("searchResults");
    if (!searchResults) return;

    const currentLang =
      languageSelect.value || localStorage.getItem("preferredLanguage") || "en";

    if (products.length === 0) {
      let noResultsText = "";
      let tryDifferentText = "";

      if (currentLang === "en") {
        noResultsText = `No products found for "${query}"`;
        tryDifferentText = "Try searching with different keywords";
      } else if (currentLang === "ru") {
        noResultsText = `Товары не найдены для "${query}"`;
        tryDifferentText = "Попробуйте поискать с другими ключевыми словами";
      } else if (currentLang === "hy") {
        noResultsText = `"${query}"-ի համար ապրանքներ չեն գտնվել`;
        tryDifferentText = "Փորձեք որոնել այլ հիմնաբառերով";
      }

      searchResults.innerHTML = `
        <div class="no-results">
          <h3>${noResultsText}</h3>
          <p>${tryDifferentText}</p>
        </div>
      `;
    } else {
      let resultsText = "";
      if (currentLang === "en")
        resultsText = `Search results for "${query}" (${products.length} found)`;
      else if (currentLang === "ru")
        resultsText = `Результаты поиска для "${query}" (найдено: ${products.length})`;
      else if (currentLang === "hy")
        resultsText = `Որոնման արդյունքներ "${query}" (գտնվել է: ${products.length})`;

      let addToCartText = "";
      if (currentLang === "en") addToCartText = "Add to cart";
      else if (currentLang === "ru") addToCartText = "Добавить в корзину";
      else if (currentLang === "hy") addToCartText = "Ավելացնել զամբյուղում";

      searchResults.innerHTML = `
        <div class="search-results-content">
          <h3>${resultsText}</h3>
          <div class="search-results-grid">
            ${products
              .map(
                (product) => `
              <div class="search-result-item">
                <div class="search-result-item-content">
                  <img src="${product.image}" alt="${
                  product.name
                }" onerror="this.src='product/placeholder.jpg'">
                  <div class="search-result-item-info">
                    <h4>${product.name}</h4>
                    <p>$${product.price.toFixed(2)}</p>
                  </div>
                </div>
                <button class="search-result-add-btn" data-product-id="${
                  product.id
                }">
                  ${addToCartText}
                </button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      // Add event listeners to search result buttons
      searchResults
        .querySelectorAll(".search-result-add-btn")
        .forEach((button) => {
          button.addEventListener("click", function () {
            const productId = parseInt(this.getAttribute("data-product-id"));
            addToCartFromSearch(productId);
          });
        });
    }

    const closeBtn = document.createElement("button");
    closeBtn.className = "search-results-close";
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", () => {
      searchResults.classList.remove("active");
    });
    searchResults.insertBefore(closeBtn, searchResults.firstChild);
    searchResults.classList.add("active");

    // Close search results when clicking outside
    document.addEventListener("click", function closeSearchResults(event) {
      if (
        searchResults.classList.contains("active") &&
        !searchResults.contains(event.target) &&
        event.target !== searchIcon &&
        event.target !== searchInput
      ) {
        searchResults.classList.remove("active");
        document.removeEventListener("click", closeSearchResults);
      }
    });
  }

  // Function for search results to add to cart
  window.addToCartFromSearch = function (productId) {
    const searchResults = document.getElementById("searchResults");
    if (searchResults) {
      searchResults.classList.remove("active");
    }
    addToCart(productId, 1);
  };

  // Initialize everything
  loadCartFromStorage();
  initSlider();
  initAddToCartButtons();
  updateCart();

  console.log("All JavaScript functionality initialized!");
});
