document.addEventListener("DOMContentLoaded", function () {
  // ==================== MOBILE MENU ====================
  const burgerMenu = document.getElementById("burgerMenu");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  function openMobileMenu() {
    mobileMenu.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  if (burgerMenu) burgerMenu.addEventListener("click", openMobileMenu);
  if (closeMenu) closeMenu.addEventListener("click", closeMobileMenu);

  document.addEventListener("click", function (event) {
    if (mobileMenu && mobileMenu.classList.contains("active")) {
      if (!mobileMenu.contains(event.target) && !burgerMenu.contains(event.target)) {
        closeMobileMenu();
      }
    }
  });

  // ==================== MODALS ====================
  const loginModal = document.getElementById("loginModal");
  const cartModal = document.getElementById("cartModal");
  const openLoginModal = document.getElementById("openLoginModal");
  const cartIcon = document.getElementById("cartIcon");
  const mobileCart = document.getElementById("mobileCart");
  const mobileLogin = document.getElementById("mobileLogin");
  const closeModalBtns = document.querySelectorAll(".close-modal");

  function openModal(modal) {
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }

  if (openLoginModal) {
    openLoginModal.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(loginModal);
      showForm("login");
    });
  }

  if (mobileLogin) {
    mobileLogin.addEventListener("click", function () {
      openModal(loginModal);
      showForm("login");
      closeMobileMenu();
    });
  }

  if (cartIcon) {
    cartIcon.addEventListener("click", function () {
      updateCartDisplay();
      openModal(cartModal);
    });
  }

  if (mobileCart) {
    mobileCart.addEventListener("click", function () {
      updateCartDisplay();
      openModal(cartModal);
      closeMobileMenu();
    });
  }

  closeModalBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      closeModal(loginModal);
      closeModal(cartModal);
    });
  });

  window.addEventListener("click", function (event) {
    if (event.target === loginModal) closeModal(loginModal);
    if (event.target === cartModal) closeModal(cartModal);
  });

  // ==================== FORM SWITCH ====================
  const loginFormContainer = document.getElementById("loginForm");
  const registerFormContainer = document.getElementById("registerForm");
  const switchFormBtns = document.querySelectorAll(".switch-form");

  function showForm(formName) {
    if (formName === "login") {
      if (loginFormContainer) loginFormContainer.classList.add("active");
      if (registerFormContainer) registerFormContainer.classList.remove("active");
    } else {
      if (loginFormContainer) loginFormContainer.classList.remove("active");
      if (registerFormContainer) registerFormContainer.classList.add("active");
    }
  }

  switchFormBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const formToShow = this.getAttribute("data-form");
      showForm(formToShow);
    });
  });

  // ==================== FORM HANDLING ====================
  const loginForm = document.getElementById("loginFormElement");
  const registerFormElement = document.getElementById("registerFormElement");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email")?.value || "";
      const password = document.getElementById("password")?.value || "";

      if (!email || !password) {
        showNotification("Please fill in all fields", "error");
        return;
      }

      showNotification("Login successful!", "success");
      closeModal(loginModal);
      this.reset();
    });
  }

  if (registerFormElement) {
    registerFormElement.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("regName")?.value || "";
      const email = document.getElementById("regEmail")?.value || "";
      const password = document.getElementById("regPassword")?.value || "";
      const confirmPassword = document.getElementById("regConfirmPassword")?.value || "";
      const terms = document.getElementById("terms")?.checked || false;

      if (!name || !email || !password || !confirmPassword) {
        showNotification("Please fill in all fields", "error");
        return;
      }

      if (password !== confirmPassword) {
        showNotification("Passwords do not match", "error");
        return;
      }

      if (password.length < 6) {
        showNotification("Password must be at least 6 characters", "error");
        return;
      }

      if (!terms) {
        showNotification("Please agree to the terms and conditions", "error");
        return;
      }

      showNotification("Registration successful! Please login.", "success");
      showForm("login");
      this.reset();
    });
  }

  // ==================== CART SYSTEM ====================
  let cartItems = [];

  const products = [
    { id: 1, name: "JBL Turbo Pro 3", price: 243, image: "product/p1.webp" },
    { id: 2, name: "AirPods Pro 3", price: 300, image: "product/p2.jpg" },
    { id: 3, name: "Beats Studio Buds", price: 155, image: "product/p3.jpg" },
    { id: 4, name: "JBL Tune 670NC", price: 55.6, image: "product/p4.webp" },
    { id: 5, name: "JBL Quantum ONE", price: 330, image: "product/p5.webp" },
    { id: 6, name: "JBL Quantum 910X Wireless", price: 340.45, image: "product/p6.webp" },
    { id: 7, name: "RAZER KRAKEN V4", price: 210, image: "product/p7.webp" },
    { id: 8, name: "RAZER KRAKEN KITTY V3 X", price: 125.3, image: "product/p8.webp" },
    { id: 9, name: "Hesh® ANC", price: 100, image: "product/p9.webp" }
  ];

  function saveCart() {
    localStorage.setItem("headphoneCart", JSON.stringify(cartItems));
  }

  function loadCart() {
    const saved = localStorage.getItem("headphoneCart");
    if (saved) {
      cartItems = JSON.parse(saved);
      updateCartDisplay();
    }
  }

  function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cartItems.find(item => item.id === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cartItems.push({ ...product, quantity });
    }

    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, "success");
  }

  function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
  }

  function updateQuantity(productId, newQuantity) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
      if (newQuantity < 1) {
        removeFromCart(productId);
      } else {
        item.quantity = newQuantity;
        saveCart();
        updateCartDisplay();
      }
    }
  }

  function updateCartDisplay() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    document.querySelectorAll(".cart-icon p, .mobile-cart p").forEach(el => {
      el.textContent = `${totalItems} Items Added`;
    });

    const cartTotalPrice = document.getElementById("cartTotalPrice");
    if (cartTotalPrice) cartTotalPrice.textContent = `${totalPrice.toFixed(2)} $`;

    renderCartItems();
  }

  function renderCartItems() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    if (cartItems.length === 0) {
      container.innerHTML = `
        <div class="empty-cart-message">
          <i class="fas fa-shopping-basket"></i>
          <p data-i18n="cart_empty">Your cart is empty</p>
        </div>
      `;
      return;
    }

    container.innerHTML = cartItems.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='product/placeholder.jpg'">
        <div class="cart-item-details">
          <h4>${escapeHtml(item.name)}</h4>
          <p>Price: $${item.price.toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="quantity-btn minus" data-id="${item.id}">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn plus" data-id="${item.id}">+</button>
          </div>
        </div>
        <div class="cart-item-total">
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join("");

    document.querySelectorAll(".quantity-btn.minus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const item = cartItems.find(i => i.id === id);
        if (item) updateQuantity(id, item.quantity - 1);
      });
    });

    document.querySelectorAll(".quantity-btn.plus").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const item = cartItems.find(i => i.id === id);
        if (item) updateQuantity(id, item.quantity + 1);
      });
    });

    document.querySelectorAll(".remove-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        removeFromCart(id);
      });
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Add to cart buttons
  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      const slider = this.closest(".slider");
      if (slider) {
        const productId = parseInt(slider.dataset.productId);
        const productName = slider.dataset.productName;
        addToCart(productId, 1);
        
        const originalText = this.textContent;
        this.textContent = "Added!";
        setTimeout(() => { this.textContent = originalText; }, 1500);
      }
    });
  });

  // ==================== NOTIFICATION ====================
  function showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    notification.style.background = type === "error" ? "#ff4444" : "var(--primary-color)";
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  }

  // ==================== SLIDER ====================
  function initSlider() {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev-slide");
    const nextBtn = document.querySelector(".next-slide");
    const wrapper = document.querySelector(".sliders-wrapper");

    if (!slides.length || !wrapper) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateSlider() {
      wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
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

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        currentSlide = i;
        updateSlider();
      });
    });

    updateSlider();

    let autoSlide = setInterval(nextSlide, 5000);
    wrapper.addEventListener("mouseenter", () => clearInterval(autoSlide));
    wrapper.addEventListener("mouseleave", () => {
      autoSlide = setInterval(nextSlide, 5000);
    });
  }

  // ==================== LANGUAGE SYSTEM ====================
  const languageSelect = document.getElementById("languageSelect");
  const mobileLanguageSelect = document.getElementById("mobileLanguageSelect");

  const translations = {
    en: {
      items_added: "Items Added", login_sign_up: "Login or Sign Up", features: "Features", products: "Products",
      blog: "Blog", about: "About", contact: "Contact", home: "Home", login_title: "Login", email: "Email",
      password: "Password", remember_me: "Remember Me", login_button: "Login", no_account: "No account?",
      register_link: "Register", register_title: "Register", name: "Name", confirm_password: "Repeat password",
      agree_terms: "I agree with terms and conditions", register_button: "Register", have_account: "Already have an account?",
      login_link: "Login", your_cart: "Your cart", cart_empty: "Your cart is empty", total: "Total",
      checkout: "Place an order", discover_products: "Discover Our Latest Products", banner_text: "Premium quality headphones for the best audio experience. Shop now and enjoy crystal clear sound!",
      buy_now: "Buy Now", top_sellers: "Top Sellers", add_to_cart: "Add to cart", beats_studio_buds: "Beats Studio Buds",
      jbl_tune_670nc: "JBL Tune 670NC", jbl_quantum_one: "JBL Quantum ONE", jbl_quantum_910x: "JBL Quantum 910X Wireless",
      razer_kraken_v4: "RAZER KRAKEN V4", razer_kitty_v3: "RAZER KRAKEN KITTY V3 X", hesh_anc: "Hesh® ANC",
      why_choose_us: "Why Choose Us", free_shipping: "Free Shipping", free_shipping_desc: "Free worldwide shipping on all orders",
      warranty: "2-Year Warranty", warranty_desc: "Every product comes with warranty", support: "Support 24/7",
      support_desc: "Round-the-clock customer support", return_policy: "30-Day Return", return_desc: "Easy return policy within 30 days",
      about_us: "About Us", about_desc: "We are passionate about providing the best audio experience. Our mission is to deliver premium quality headphones with exceptional customer service.",
      about_desc_2: "With years of experience in the audio industry, we carefully select each product to ensure it meets our high standards of quality and performance.",
      learn_more_about: "Learn More About Us", stay_updated: "Stay Updated", subscribe_text: "Subscribe to get special offers and news",
      subscribe: "Subscribe", contact_us: "Contact Us", address: "Address", full_address: "123 Street, Yerevan, Armenia",
      phone: "Phone", send_message: "Send Message", footer_description: "Best headphones shop with premium quality products and excellent service.",
      quick_links: "Quick Links", categories: "Categories", wireless_headphones: "Wireless Headphones",
      gaming_headphones: "Gaming Headphones", noise_cancelling: "Noise Cancelling", sports_earphones: "Sports Earphones",
      accessories: "Accessories", contact_info: "Contact Info", all_rights_reserved: "All rights reserved.",
      privacy_policy: "Privacy Policy", terms_conditions: "Terms & Conditions", forgot_password: "Forgot password?"
    },
    ru: {
      items_added: "Добавлено товаров", login_sign_up: "Вход или Регистрация", features: "Особенности",
      products: "Товары", about: "О нас", contact: "Контакты", home: "Главная", login_title: "Вход",
      email: "Эл. почта", password: "Пароль", remember_me: "Запомнить меня", login_button: "Войти",
      no_account: "Нет аккаунта?", register_link: "Регистрация", register_title: "Регистрация", name: "Имя",
      confirm_password: "Повторите пароль", agree_terms: "Я согласен с условиями", register_button: "Зарегистрироваться",
      have_account: "Уже есть аккаунт?", login_link: "Войти", your_cart: "Ваша корзина", cart_empty: "Ваша корзина пуста",
      total: "Итого", checkout: "Оформить заказ", discover_products: "Откройте наши новинки",
      banner_text: "Премиальные наушники для лучшего звука. Покупайте сейчас и наслаждайтесь кристально чистым звуком!",
      buy_now: "Купить сейчас", top_sellers: "Хиты продаж", add_to_cart: "В корзину",
      why_choose_us: "Почему выбирают нас", free_shipping: "Бесплатная доставка",
      free_shipping_desc: "Бесплатная доставка по всему миру", warranty: "2 года гарантии",
      warranty_desc: "Каждый товар с гарантией", support: "Поддержка 24/7",
      support_desc: "Круглосуточная поддержка", return_policy: "Возврат 30 дней",
      return_desc: "Легкий возврат в течение 30 дней", about_us: "О нас",
      about_desc: "Мы увлечены созданием лучшего аудио-опыта. Наша миссия - предлагать наушники премиум-класса с исключительным сервисом.",
      about_desc_2: "С многолетним опытом в аудиоиндустрии, мы тщательно отбираем каждый продукт.",
      learn_more_about: "Узнать больше", stay_updated: "Будьте в курсе",
      subscribe_text: "Подпишитесь на новости и акции", subscribe: "Подписаться",
      contact_us: "Свяжитесь с нами", address: "Адрес", full_address: "ул. 123, Ереван, Армения",
      phone: "Телефон", send_message: "Отправить", footer_description: "Лучший магазин наушников с премиальными товарами.",
      quick_links: "Быстрые ссылки", categories: "Категории", all_rights_reserved: "Все права защищены.",
      privacy_policy: "Политика конфиденциальности", terms_conditions: "Условия использования",
      forgot_password: "Забыли пароль?"
    },
    hy: {
      items_added: "Ավելացված ապրանքներ", login_sign_up: "Մուտք կամ Գրանցում", features: "Առանձնահատկություններ",
      products: "Ապրանքներ", about: "Մեր մասին", contact: "Կապ", home: "Գլխավոր",
      login_title: "Մուտք", email: "Էլ․ փոստ", password: "Գաղտնաբառ", remember_me: "Հիշել ինձ",
      login_button: "Մուտք", no_account: "Հաշիվ չունե՞ք", register_link: "Գրանցվել",
      register_title: "Գրանցում", name: "Անուն", confirm_password: "Կրկնել գաղտնաբառը",
      agree_terms: "Համաձայն եմ պայմաններին", register_button: "Գրանցվել",
      have_account: "Արդեն ունե՞ք հաշիվ", login_link: "Մուտք", your_cart: "Ձեր զամբյուղը",
      cart_empty: "Զամբյուղը դատարկ է", total: "Ընդհանուր", checkout: "Ձևակերպել պատվերը",
      discover_products: "Բացահայտեք մեր նոր ապրանքները",
      banner_text: "Պրեմիում որակի ականջակալներ լավագույն ձայնի համար: Գնեք հիմա և վայելեք բյուրեղյա մաքուր ձայն:",
      buy_now: "Գնել հիմա", top_sellers: "Թոփ վաճառք", add_to_cart: "Ավելացնել զամբյուղում",
      why_choose_us: "Ինչու՞ ընտրել մեզ", free_shipping: "Անվճար առաքում",
      free_shipping_desc: "Անվճար առաքում ամբողջ աշխարհով", warranty: "2 տարվա երաշխիք",
      warranty_desc: "Յուրաքանչյուր ապրանք երաշխիքով", support: "Աջակցություն 24/7",
      support_desc: "Շուրջօրյա աջակցություն", return_policy: "30-օրյա վերադարձ",
      return_desc: "Հեշտ վերադարձ 30 օրվա ընթացքում", about_us: "Մեր մասին",
      about_desc: "Մենք կրքոտ ենք լավագույն աուդիո փորձի հանդեպ: Մեր առաքելությունն է մատուցել պրեմիում որակի ականջակալներ բացառիկ սպասարկմամբ:",
      about_desc_2: "Տարիների փորձով աուդիո ոլորտում, մենք ուշադիր ընտրում ենք յուրաքանչյուր ապրանք:",
      learn_more_about: "Իմանալ ավելին", stay_updated: "Մնացեք թարմացված",
      subscribe_text: "Բաժանորդագրվեք նորություններին և առաջարկներին", subscribe: "Բաժանորդագրվել",
      contact_us: "Կապ մեզ հետ", address: "Հասցե", full_address: "Փողոց 123, Երևան, Հայաստան",
      phone: "Հեռախոս", send_message: "Ուղարկել", footer_description: "Լավագույն ականջակալների խանութ պրեմիում ապրանքներով:",
      quick_links: "Արագ հղումներ", categories: "Կատեգորիաներ", all_rights_reserved: "Բոլոր իրավունքները պաշտպանված են:",
      privacy_policy: "Գաղտնիության քաղաքականություն", terms_conditions: "Օգտագործման պայմաններ",
      forgot_password: "Մոռացե՞լ եք գաղտնաբառը"
    }
  };

  function changeLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = translations[lang][key];
        } else if (el.tagName === "OPTION") {
          el.textContent = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });
    localStorage.setItem("preferredLanguage", lang);
  }

  const savedLang = localStorage.getItem("preferredLanguage") || "en";
  if (languageSelect) languageSelect.value = savedLang;
  if (mobileLanguageSelect) mobileLanguageSelect.value = savedLang;
  changeLanguage(savedLang);

  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      changeLanguage(languageSelect.value);
      if (mobileLanguageSelect) mobileLanguageSelect.value = languageSelect.value;
    });
  }

  if (mobileLanguageSelect) {
    mobileLanguageSelect.addEventListener("change", () => {
      changeLanguage(mobileLanguageSelect.value);
      if (languageSelect) languageSelect.value = mobileLanguageSelect.value;
    });
  }

  // ==================== SEARCH ====================
  const searchInput = document.getElementById("search");
  const searchIcon = document.querySelector(".search-icon i");

  function performSearch(query) {
    if (!query.trim()) {
      const resultsDiv = document.getElementById("searchResults");
      if (resultsDiv) resultsDiv.classList.remove("active");
      return;
    }

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );

    displaySearchResults(filtered, query);
  }

  function displaySearchResults(results, query) {
    let resultsDiv = document.getElementById("searchResults");
    if (!resultsDiv) {
      resultsDiv = document.createElement("div");
      resultsDiv.id = "searchResults";
      resultsDiv.className = "search-results";
      document.body.appendChild(resultsDiv);
    }

    const lang = languageSelect?.value || "en";
    const notFoundText = lang === "en" ? "No products found" : lang === "ru" ? "Товары не найдены" : "Ապրանքներ չեն գտնվել";

    if (results.length === 0) {
      resultsDiv.innerHTML = `
        <button class="search-results-close">&times;</button>
        <div class="no-results"><h3>${notFoundText} "${escapeHtml(query)}"</h3></div>
      `;
    } else {
      const addToCartText = translations[lang]?.add_to_cart || "Add to cart";
      resultsDiv.innerHTML = `
        <button class="search-results-close">&times;</button>
        <div class="search-results-content">
          <h3>${results.length} ${lang === "en" ? "results for" : lang === "ru" ? "результатов для" : "արդյունք"} "${escapeHtml(query)}"</h3>
          <div class="search-results-grid">
            ${results.map(p => `
              <div class="search-result-item">
                <div class="search-result-item-content">
                  <img src="${p.image}" onerror="this.src='product/placeholder.jpg'">
                  <div class="search-result-item-info">
                    <h4>${escapeHtml(p.name)}</h4>
                    <p>$${p.price.toFixed(2)}</p>
                  </div>
                </div>
                <button class="search-result-add-btn" data-id="${p.id}">${addToCartText}</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      resultsDiv.querySelectorAll(".search-result-add-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          addToCart(parseInt(btn.dataset.id), 1);
          resultsDiv.classList.remove("active");
        });
      });
    }

    const closeBtn = resultsDiv.querySelector(".search-results-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => resultsDiv.classList.remove("active"));
    }

    resultsDiv.classList.add("active");
  }

  if (searchIcon) {
    searchIcon.addEventListener("click", () => {
      if (window.innerWidth <= 768 && searchInput) {
        if (searchInput.style.display === "block") {
          performSearch(searchInput.value);
          searchInput.style.display = "none";
        } else {
          searchInput.style.display = "block";
          searchInput.focus();
        }
      } else if (searchInput) {
        performSearch(searchInput.value);
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") performSearch(searchInput.value);
    });
  }

  document.addEventListener("click", (e) => {
    const resultsDiv = document.getElementById("searchResults");
    if (resultsDiv && resultsDiv.classList.contains("active")) {
      if (!resultsDiv.contains(e.target) && e.target !== searchIcon && e.target !== searchInput) {
        resultsDiv.classList.remove("active");
      }
    }
  });

  // ==================== BACK TO TOP ====================
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (backToTop) {
      if (window.scrollY > 300) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==================== SMOOTH SCROLL ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#" || href.includes("modal") || href.includes("reset") || href === "#") return;
      e.preventDefault();
      const targetId = href.substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
        if (window.innerWidth <= 768) closeMobileMenu();
      }
    });
  });

  // ==================== NEWSLETTER ====================
  const subscribeForm = document.querySelector(".subscribe-form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = subscribeForm.querySelector('input[type="email"]')?.value;
      if (!email || !email.includes("@")) {
        showNotification("Please enter a valid email", "error");
        return;
      }
      showNotification("Thank you for subscribing!", "success");
      subscribeForm.reset();
    });
  }

  // ==================== CONTACT FORM ====================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputs = contactForm.querySelectorAll("input, textarea");
      let isValid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) isValid = false;
      });
      if (!isValid) {
        showNotification("Please fill in all fields", "error");
        return;
      }
      showNotification("Message sent successfully!", "success");
      contactForm.reset();
    });
  }

  // ==================== BUY NOW BUTTON ====================
  const buyNowBtn = document.querySelector(".buy-now-btn");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ==================== ABOUT BUTTON ====================
  const aboutBtn = document.querySelector(".about-btn");
  if (aboutBtn) {
    aboutBtn.addEventListener("click", () => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ==================== INITIALIZE ====================
  loadCart();
  initSlider();

  // Fix for mobile search input
  if (window.innerWidth <= 768 && searchInput) {
    searchInput.style.display = "none";
  }

  console.log("Headphones Shopper initialized!");
});