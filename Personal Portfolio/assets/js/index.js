// ============================================================================
// ACTIVE NAVIGATION HIGHLIGHT - Highlights current section in nav
// ============================================================================
function initializeActiveNav() {
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    function updateActiveNav() {
        var currentSectionId = "";


        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            var sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 100) {
                currentSectionId = section.getAttribute("id");
            }
        }


        for (var i = 0; i < navLinks.length; i++) {
            var link = navLinks[i];
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        }
    }

    window.addEventListener("scroll", function () {
        updateActiveNav();
    });
    updateActiveNav();
}

// ============================================================================
// SETTINGS SIDEBAR - Customization panel functionality
// ============================================================================
function initializeSettings() {
    var sidebar = document.getElementById("settings-sidebar");
    var settingsToggle = document.getElementById("settings-toggle");
    var closeSettings = document.getElementById("close-settings");
    var resetSettings = document.getElementById("reset-settings");
    var fontOptions = document.querySelectorAll(".font-option");
    var themeColorsGrid = document.getElementById("theme-colors-grid");

    if (!sidebar || !settingsToggle) {
        return;
    }

    var themePresets = [
        {
            name: "Purple Blue",
            primary: "#6366f1",
            secondary: "#8b5cf6",
            accent: "#a855f7"
        },
        {
            name: "Pink Orange",
            primary: "#ec4899",
            secondary: "#f97316",
            accent: "#fb923c"
        },
        {
            name: "Green Emerald",
            primary: "#10b981",
            secondary: "#059669",
            accent: "#34d399"
        },
        {
            name: "Blue Cyan",
            primary: "#3b82f6",
            secondary: "#06b6d4",
            accent: "#22d3ee"
        },
        {
            name: "Red Rose",
            primary: "#ef4444",
            secondary: "#f43f5e",
            accent: "#fb7185"
        },
        {
            name: "Amber Orange",
            primary: "#f59e0b",
            secondary: "#ea580c",
            accent: "#fbbf24"
        }
    ];

    function openSidebar() {
        sidebar.classList.remove("translate-x-full");
        settingsToggle.style.right = "20rem";
    } // ← FIXED: Added closing brace here

    function closeSidebar() {
        sidebar.classList.add("translate-x-full");
        settingsToggle.style.right = "0";
    }

    settingsToggle.addEventListener("click", openSidebar);
    closeSettings.addEventListener("click", closeSidebar);

    document.addEventListener("click", function (event) {
        if (!sidebar.contains(event.target) &&
            !settingsToggle.contains(event.target) &&
            !sidebar.classList.contains("translate-x-full")) {
            closeSidebar();
        }
    });

    for (var i = 0; i < fontOptions.length; i++) {
        var option = fontOptions[i];
        option.addEventListener("click", function () {
            var selectedFont = this.getAttribute("data-font");
            changeFont(selectedFont);
        });
    }

    function changeFont(fontName) {
        document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
        document.body.classList.add("font-" + fontName);

        for (var i = 0; i < fontOptions.length; i++) {
            var button = fontOptions[i];
            var buttonFont = button.getAttribute("data-font");

            if (buttonFont === fontName) {
                button.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
                button.classList.remove("border-slate-200", "dark:border-slate-700");
            } else {
                button.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
                button.classList.add("border-slate-200", "dark:border-slate-700");
            }
        }

        localStorage.setItem("selectedFont", fontName);
    }

    if (themeColorsGrid) {
        themeColorsGrid.innerHTML = "";

        for (var i = 0; i < themePresets.length; i++) {
            var preset = themePresets[i];
            var colorButton = document.createElement("button");
            colorButton.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
            colorButton.style.background = "linear-gradient(135deg, " + preset.primary + ", " + preset.secondary + ")";
            colorButton.setAttribute("title", preset.name);
            colorButton.setAttribute("data-primary", preset.primary);
            colorButton.setAttribute("data-secondary", preset.secondary);
            colorButton.setAttribute("data-accent", preset.accent);

            colorButton.addEventListener("click", function () {
                var primaryColor = this.getAttribute("data-primary");
                var secondaryColor = this.getAttribute("data-secondary");
                var accentColor = this.getAttribute("data-accent");

                applyTheme(primaryColor, secondaryColor, accentColor);

                var themeButtons = themeColorsGrid.querySelectorAll("button");
                for (var j = 0; j < themeButtons.length; j++) {
                    themeButtons[j].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
                }

                this.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");

                localStorage.setItem("selectedTheme", JSON.stringify({
                    primary: primaryColor,
                    secondary: secondaryColor,
                    accent: accentColor
                }));
            });

            themeColorsGrid.appendChild(colorButton);
        }
    }

    if (resetSettings) {
        resetSettings.addEventListener("click", function () {
            localStorage.removeItem("selectedTheme");
            localStorage.removeItem("selectedFont");
            changeFont("tajawal");

            var defaultTheme = themePresets[0];
            applyTheme(defaultTheme.primary, defaultTheme.secondary, defaultTheme.accent);

            var defaultColorButton = themeColorsGrid.querySelector("button");
            if (defaultColorButton) {
                defaultColorButton.click();
            }

            closeSidebar();
        });
    }

    function loadSavedFont() {
        var savedFont = localStorage.getItem("selectedFont");
        changeFont(savedFont || "tajawal");
    }

    loadSavedFont();
}

// ============================================================================
// APPLY THEME - Changes CSS custom properties for colors
// ============================================================================
function applyTheme(primaryColor, secondaryColor, accentColor) {

    document.documentElement.style.setProperty("--color-primary", primaryColor);
    document.documentElement.style.setProperty("--color-secondary", secondaryColor);
    document.documentElement.style.setProperty("--color-accent", accentColor);


    var gradientElements = document.querySelectorAll('[class*="from-primary"], [class*="to-secondary"], [class*="from-secondary"]');

    for (var i = 0; i < gradientElements.length; i++) {
        var element = gradientElements[i];
        element.offsetHeight;
    }

    updateGradients(primaryColor, secondaryColor);
}

// ============================================================================
// UPDATE GRADIENTS - Updates inline gradient backgrounds
// ============================================================================
function updateGradients(primaryColor, secondaryColor) {

    var gradientElements = document.querySelectorAll('[style*="linear-gradient"]');

    for (var i = 0; i < gradientElements.length; i++) {
        var element = gradientElements[i];
        var currentBackground = element.style.background;

        if (currentBackground.includes("linear-gradient")) {

            var gradientRegex = /linear-gradient\([^)]+\)/;
            var newGradient = "linear-gradient(135deg, " + primaryColor + ", " + secondaryColor + ")";
            element.style.background = currentBackground.replace(gradientRegex, newGradient);
        }
    }
}

// ============================================================================
// LOAD SAVED THEME - Loads theme from localStorage
// ============================================================================
function loadSavedTheme() {
    var savedTheme = localStorage.getItem("selectedTheme");

    if (savedTheme) {

        var theme = JSON.parse(savedTheme);
        var primary = theme.primary || theme.from;
        var secondary = theme.secondary || theme.to;
        var accent = theme.accent || theme.primary || theme.from;

        applyTheme(primary, secondary, accent);

        setTimeout(() => {
            var themeButtons = document.querySelectorAll("#theme-colors-grid button");

            for (var i = 0; i < themeButtons.length; i++) {
                var button = themeButtons[i];
                var buttonPrimary = button.getAttribute("data-primary");
                var buttonSecondary = button.getAttribute("data-secondary");

                if (buttonPrimary === primary && buttonSecondary === secondary) {

                    for (var j = 0; j < themeButtons.length; j++) {
                        themeButtons[j].classList.remove(
                            "ring-2",
                            "ring-primary",
                            "ring-offset-2",
                            "ring-offset-white",
                            "dark:ring-offset-slate-900"
                        );
                    }


                    button.classList.add(
                        "ring-2",
                        "ring-primary",
                        "ring-offset-2",
                        "ring-offset-white",
                        "dark:ring-offset-slate-900"
                    );
                }
            }
        }, 100);

    }
}

// ============================================================================
// INITIALIZE ALL FEATURES - Main initialization function
// ============================================================================
document.addEventListener("DOMContentLoaded", function () {

    initializeActiveNav();
    initializeSettings();
    initializeThemeToggle();
    initializePortfolioFilter();
    initializeTestimonialsCarousel();
    initializeScrollToTop();
    initializeCustomSelects();
    initializeContactForm();
    loadSavedTheme();

    console.log("All features initialized successfully!");
});

// ============================================================================
// THEME TOGGLE (Dark/Light Mode)
// ============================================================================
function initializeThemeToggle() {
    var themeToggleButton = document.getElementById("theme-toggle-button");
    var htmlElement = document.documentElement;

    if (!themeToggleButton) return;

    if ((localStorage.getItem("theme") || "dark") === "dark") {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }

    themeToggleButton.addEventListener("click", function () {
        const isDark = htmlElement.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// ============================================================================
// PORTFOLIO FILTER - Filter portfolio items by category
// ============================================================================
function initializePortfolioFilter() {
    var filterButtons = document.querySelectorAll(".portfolio-filter");
    var portfolioItems = document.querySelectorAll(".portfolio-item");
    var portfolioGrid = document.getElementById("portfolio-grid");

    if (filterButtons.length === 0 || portfolioItems.length === 0) return;


    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            var filterValue = this.getAttribute("data-filter");

            for (var j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
                filterButtons[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
            }

            this.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
            this.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");

            for (var k = 0; k < portfolioItems.length; k++) {
                portfolioItems[k].style.opacity = "0";
                portfolioItems[k].style.transform = "scale(0.8)";
            }

            setTimeout(function () {
                for (var l = 0; l < portfolioItems.length; l++) {
                    var item = portfolioItems[l];
                    var itemCategory = item.getAttribute("data-category");

                    if (filterValue === "all" || itemCategory === filterValue) {
                        item.style.display = "block";
                    } else {
                        item.style.display = "none";
                    }
                }

                setTimeout(function () {
                    for (var m = 0; m < portfolioItems.length; m++) {
                        var item = portfolioItems[m];
                        var itemCategory = item.getAttribute("data-category");

                        if (filterValue === "all" || itemCategory === filterValue) {
                            item.style.opacity = "1";
                            item.style.transform = "scale(1)";
                        }
                    }
                }, 50);
            }, 300);
        });
    }
    for (var i = 0; i < portfolioItems.length; i++) {
        portfolioItems[i].style.transition = "opacity 0.3s ease, transform 0.3s ease";
    }
}

// ============================================================================
// TESTIMONIALS CAROUSEL - Slideshow for testimonials
// ============================================================================
function initializeTestimonialsCarousel() {
    var carousel = document.getElementById("testimonials-carousel");
    var prevButton = document.getElementById("prev-testimonial");
    var nextButton = document.getElementById("next-testimonial");
    var indicators = document.querySelectorAll(".carousel-indicator");
    var testimonialCards = document.querySelectorAll(".testimonial-card");

    if (!carousel || !prevButton || !nextButton || testimonialCards.length === 0) {
        return
    };

    var currentIndex = 0;
    var totalItems = testimonialCards.length;

    function calculateItemsPerView() {
        if (window.innerWidth < 640) {
            return 1
        };
        if (window.innerWidth < 1024) {
            return 2
        };
        return 3;
    }

    var itemsPerView = calculateItemsPerView();
    var maxIndex = totalItems - itemsPerView;

    function updateCarousel() {
        itemsPerView = calculateItemsPerView();
        maxIndex = totalItems - itemsPerView;

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        var itemWidthPercentage = 100 / itemsPerView;
        var translateX = currentIndex * itemWidthPercentage;

        carousel.style.transform = `translateX(${translateX}%)`;

        for (var i = 0; i < indicators.length; i++) {
            if (i === currentIndex) {
                indicators[i].classList.add("active", "bg-accent", "scale-125");
                indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
            } else {
                indicators[i].classList.remove("active", "bg-accent", "scale-125");
                indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
            }
        }
    }

    function nextSlide() {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex;
        }
        updateCarousel();
    }

    function goToSlide(index) {
        if (index >= 0 && index <= maxIndex) {
            currentIndex = index;
            updateCarousel();
        }
    }

    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);

    for (var i = 0; i < indicators.length; i++) {
        indicators[i].addEventListener("click", function () {
            var indicatorIndex = Array.from(indicators).indexOf(this);
            goToSlide(indicatorIndex);
        });
    }

    window.addEventListener("resize", function () {
        updateCarousel();
    });

    updateCarousel();
}

// ============================================================================
// SCROLL TO TOP BUTTON
// ============================================================================
function initializeScrollToTop() {
    var scrollToTopButton = document.getElementById("scroll-to-top");

    if (!scrollToTopButton) return;

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            scrollToTopButton.classList.remove("opacity-0", "invisible");
            scrollToTopButton.classList.add("opacity-100", "visible");
        } else {
            scrollToTopButton.classList.remove("opacity-100", "visible");
            scrollToTopButton.classList.add("opacity-0", "invisible");
        }
    });

    scrollToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ============================================================================
// CUSTOM SELECT DROPDOWNS
// ============================================================================
function initializeCustomSelects() {
    document.querySelectorAll(".custom-select").forEach(select => {
        var selectedText = select.querySelector(".selected-text");
        var chevronIcon = select.querySelector(".fa-chevron-down");
        var optionsContainer = select.nextElementSibling;
        var options = optionsContainer.querySelectorAll(".custom-option");

        select.addEventListener("click", function (event) {
            event.stopPropagation();

            document.querySelectorAll(".custom-options").forEach(container => {
                if (container !== optionsContainer) {
                    container.classList.add("hidden");
                    container.previousElementSibling.querySelector(".fa-chevron-down").style.transform = "rotate(0deg)";
                }
            });

            optionsContainer.classList.toggle("hidden");

            if (optionsContainer.classList.contains("hidden")) {
                chevronIcon.style.transform = "rotate(0deg)";
            } else {
                chevronIcon.style.transform = "rotate(180deg)";
            }
        });

        for (var i = 0; i < options.length; i++) {
            options[i].addEventListener("click", function (event) {
                event.stopPropagation();

                var selectedValue = this.getAttribute("data-value");

                selectedText.textContent = selectedValue;
                selectedText.classList.remove("text-slate-400", "text-slate-500", "dark:text-slate-400");
                selectedText.classList.add("text-slate-800", "dark:text-white");

                for (var j = 0; j < options.length; j++) {
                    options[j].classList.remove("bg-primary/10");
                }
                this.classList.add("bg-primary/10");

                optionsContainer.classList.add("hidden");
                chevronIcon.style.transform = "rotate(0deg)";
            });
        }
    });

    var customOptions = document.querySelectorAll(".custom-options");

    for (var i = 0; i < customOptions.length; i++) {
        customOptions[i].classList.add("hidden");

        var previousElement = customOptions[i].previousElementSibling;
        if (previousElement) {
            var chevronIcon = previousElement.querySelector(".fa-chevron-down");
            if (chevronIcon) {
                chevronIcon.style.transform = "rotate(0deg)";
            }
        }
    }
}

// ============================================================================
// CONTACT FORM VALIDATION
// ============================================================================
function initializeContactForm() {
    var contactForm = document.querySelector("#contact form");

    if (!contactForm) return;

    var formInputs = contactForm.querySelectorAll("input, textarea");
    var inputNames = ["name", "email", "phone", "message"];

    for (var i = 0; i < formInputs.length; i++) {
        if (inputNames[i]) {
            formInputs[i].id = "contact-" + inputNames[i];

            var label = formInputs[i].previousElementSibling;
            if (label && label.tagName === "LABEL") {
                label.setAttribute("for", formInputs[i].id);
            }
        }
    }
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var isValid = true;

        contactForm.querySelectorAll(".error-message").forEach(error => error.remove());
        contactForm.querySelectorAll(".border-red-500").forEach(element => {
            element.classList.remove("border-red-500");
        });

        var nameInput = contactForm.querySelector('input[type="text"]');
        var emailInput = contactForm.querySelector('input[type="email"]');
        var phoneInput = contactForm.querySelector('input[type="tel"]');
        var messageTextarea = contactForm.querySelector("textarea");
        var projectTypeSelect = contactForm.querySelector('.custom-select[data-name="project-type"] .selected-text');

        if (!nameInput.value.trim()) {
            showError(nameInput, "يرجى إدخال الاسم الكامل");
            isValid = false;
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim()) {
            if (!emailRegex.test(emailInput.value)) {
                showError(emailInput, "يرجى إدخال بريد إلكتروني صحيح");
                isValid = false;
            }
        } else {
            showError(emailInput, "يرجى إدخال البريد الإلكتروني");
            isValid = false;
        }

        if (phoneInput.value.trim()) {
            var phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
            if (!phoneRegex.test(phoneInput.value.replace(/\s/g, ""))) {
                showError(phoneInput, "يرجى إدخال رقم هاتف صحيح");
                isValid = false;
            }
        }

        if (projectTypeSelect.classList.contains("text-slate-400")) {
            var selectWrapper = projectTypeSelect.closest(".custom-select-wrapper");
            selectWrapper.querySelector(".custom-select").classList.add("border-red-500");
            showError(selectWrapper, "يرجى اختيار نوع المشروع");
            isValid = false;
        }

        if (messageTextarea.value.trim()) {
            if (messageTextarea.value.trim().length < 10) {
                showError(messageTextarea, "يرجى إدخال المزيد من التفاصيل");
                isValid = false;
            }
        } else {
            showError(messageTextarea, "يرجى إدخال تفاصيل المشروع");
            isValid = false;
        }

        if (isValid) {
            showSuccessMessage();
            contactForm.reset();

            contactForm.querySelectorAll(".selected-text").forEach(select => {
                select.classList.add("text-slate-500", "dark:text-slate-400");
                select.classList.remove("text-slate-800", "dark:text-white");
            });

            contactForm.querySelector('.custom-select[data-name="project-type"] .selected-text').textContent = "اختر نوع المشروع";
            contactForm.querySelector('.custom-select[data-name="budget"] .selected-text').textContent = "اختر الميزانية";
        }
    });

    function showError(element, message) {
        var errorElement = document.createElement("p");
        errorElement.className = "error-message text-red-400 text-sm mt-1";
        errorElement.textContent = message;

        if (element.classList.contains("custom-select-wrapper")) {
            element.innerHTML += '<p class="error-message text-red-400 text-sm mt-1">' + message + '</p>';
        } else {
            element.classList.add("border-red-500");
            element.parentElement.innerHTML += '<p class="error-message text-red-400 text-sm mt-1">' + message + '</p>';
        }
    }

    function showSuccessMessage() {
        var successOverlay = document.createElement("div");
        successOverlay.className = "fixed inset-0 flex items-center justify-center z-50 bg-slate-950/80 backdrop-blur-sm";

        successOverlay.innerHTML = `
            <div class="bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center border border-slate-700 shadow-2xl transform animate-fade-in">
                <div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa-solid fa-check text-4xl text-white"></i>
                </div>
                <h3 class="text-2xl font-bold mb-3">تم إرسال رسالتك بنجاح!</h3>
                <p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>
                <button class="success-popup-close bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">
                    حسناً
                </button>
            </div>
        `;

        document.body.innerHTML += successOverlay;
        successOverlay.querySelector(".success-popup-close").addEventListener("click", () => {
            successOverlay.remove();
        });

    }

    for (var i = 0; i < formInputs.length; i++) {
        formInputs[i].addEventListener("input", function () {
            this.classList.remove("border-red-500");

            var error = this.parentElement.querySelector(".error-message");
            if (error) {
                error.remove();
            }
        });
    }
}