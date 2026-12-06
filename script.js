(function () {
    const STORAGE_LANG_KEY = "portfolio_lang";
    const STORAGE_THEME_KEY = "portfolio_theme";

    let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === "en" ? "en" : "ar";

    const translations = {
        ar: {
            langBtn: "English",
            heroTitle: "مرحباً، أنا حيدر عبد الله محمد",
            heroSubtitle: "مطور برمجيات ومواقع مبتدئ",
            heroDesc: "أتعلم البرمجة وأطور مهاراتي كل يوم في C++ و Python وتطوير الويب.",
            typingWords: ["مطور C++", "مطور ويب", "مبرمج", "متعلم للتقنية"],
            aboutTitle: "نبذة عني",
            aboutText: "أنا شغوف بعالم البرمجة وبناء الحلول التقنية. أركز حالياً على إتقان أساسيات البرمجة وتصميم صفحات ويب نظيفة وسريعة.",
            skillsTitle: "مهاراتي",
            skillsList: [
                "لغة C++ (الأساسيات والمنطق البرمجي)",
                "لغة Python",
                "تصميم الصفحات بـ HTML و CSS"
            ],
            projectsTitle: "مشاريعي",
            proj1Title: "مشروعي الأول: موقعي الشخصي",
            proj1Desc: "إنشاء وتصميم صفحة تعريفية متجاوبة باستخدام HTML و CSS.",
            proj2Title: "مشروعي الثاني: برامج بلغة C++",
            proj2Desc: "تطوير تطبيقات نصية مثل نظام تقييم الدرجات ومحاكاة العمليات البنكية.",
            contactTitle: "تواصل معي",
            contactDesc: "يمكنك مراسلتي مباشرة عبر البريد الإلكتروني أو واتساب:",
            emailBtn: "إرسال بريد إلكتروني",
            whatsappBtn: "تواصل عبر واتساب"
        },
        en: {
            langBtn: "العربية",
            heroTitle: "Hello, I am Haidar Abdullah Mohammed",
            heroSubtitle: "Beginner Software and Web Developer",
            heroDesc: "I learn programming and improve my skills every day in C++, Python and web development.",
            typingWords: ["C++ Developer", "Web Developer", "Programmer", "Technology Learner"],
            aboutTitle: "About Me",
            aboutText: "I am passionate about programming and building technical solutions. I focus on mastering programming basics and designing clean, fast websites.",
            skillsTitle: "My Skills",
            skillsList: [
                "C++ (Fundamentals and Programming Logic)",
                "Python",
                "Page Design with HTML and CSS"
            ],
            projectsTitle: "My Projects",
            proj1Title: "Project 1: My Personal Portfolio",
            proj1Desc: "Creating and designing a responsive profile page using HTML and CSS.",
            proj2Title: "Project 2: C++ Programs",
            proj2Desc: "Building console applications such as a grade evaluator and a banking simulation.",
            contactTitle: "Contact Me",
            contactDesc: "You can contact me directly by email or WhatsApp:",
            emailBtn: "Send Email",
            whatsappBtn: "Contact on WhatsApp"
        }
    };

    const themeBtn = document.getElementById("themeBtn");
    const langBtn = document.getElementById("langBtn");

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-mode", isDark);
        if (themeBtn) {
            themeBtn.textContent = isDark ? "☀️" : "🌙";
        }
        try {
            localStorage.setItem(STORAGE_THEME_KEY, isDark ? "dark" : "light");
        } catch (e) {}
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let typingTimer = null;

    function typingEffect() {
        clearTimeout(typingTimer);
        const typingEl = document.getElementById("typing-text");
        if (!typingEl) return;

        const words = translations[currentLang].typingWords;
        if (wordIndex >= words.length) wordIndex = 0;

        const currentWord = words[wordIndex];
        typingEl.textContent = currentWord.substring(0, charIndex);

        if (!deleting && charIndex < currentWord.length) {
            charIndex++;
            typingTimer = setTimeout(typingEffect, 110);
        } else if (deleting && charIndex > 0) {
            charIndex--;
            typingTimer = setTimeout(typingEffect, 60);
        } else {
            deleting = !deleting;
            if (!deleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            typingTimer = setTimeout(typingEffect, 750);
        }
    }

    function applyLanguage(lang) {
        const t = translations[lang];
        if (!t) return;

        currentLang = lang;
        try {
            localStorage.setItem(STORAGE_LANG_KEY, lang);
        } catch (e) {}

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        setText("langBtn", t.langBtn);
        setText("heroTitle", t.heroTitle);
        setText("heroSubtitle", t.heroSubtitle);
        setText("heroDesc", t.heroDesc);
        setText("aboutTitle", t.aboutTitle);
        setText("aboutText", t.aboutText);
        setText("skillsTitle", t.skillsTitle);
        setText("projectsTitle", t.projectsTitle);
        setText("proj1Title", t.proj1Title);
        setText("proj1Desc", t.proj1Desc);
        setText("proj2Title", t.proj2Title);
        setText("proj2Desc", t.proj2Desc);
        setText("contactTitle", t.contactTitle);
        setText("contactDesc", t.contactDesc);
        setText("emailBtn", t.emailBtn);
        setText("whatsappBtn", t.whatsappBtn);

        const items = document.querySelectorAll("#skillsList li");
        items.forEach(function (li, i) {
            if (t.skillsList[i]) {
                li.textContent = t.skillsList[i];
            }
        });

        wordIndex = 0;
        charIndex = 0;
        deleting = false;
        typingEffect();
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            applyTheme(!document.body.classList.contains("dark-mode"));
        });
    }

    if (langBtn) {
        langBtn.addEventListener("click", function () {
            applyLanguage(currentLang === "ar" ? "en" : "ar");
        });
    }

    let savedDark = false;
    try {
        savedDark = localStorage.getItem(STORAGE_THEME_KEY) === "dark";
    } catch (e) {}

    applyTheme(savedDark);
    applyLanguage(currentLang);
})();
