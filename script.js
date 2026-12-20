
document.addEventListener("DOMContentLoaded", function () {

    // 1. Display current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // 2. Dark and Light Mode
    const themeBtn = document.getElementById("themeBtn");

    // Restore previously selected theme
    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateThemeButton() {
        if (themeBtn) {
            themeBtn.textContent =
                document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
        }
    }

    updateThemeButton();

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const currentTheme =
                document.body.classList.contains("dark-mode") ? "dark" : "light";

            localStorage.setItem("portfolioTheme", currentTheme);

            updateThemeButton();
        });
    }


    // 3. Sound Button
    const soundBtn = document.getElementById("soundBtn");
    let soundEnabled = true;

    function playClickSound() {
        if (!soundEnabled) return;

        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.frequency.value = 600;
            gain.gain.setValueAtTime(0.04, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(
                0.001,
                audioContext.currentTime + 0.08
            );

            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.08);

            oscillator.onended = function () {
                audioContext.close();
            };
        } catch (error) {
            console.log("Sound is not supported by this browser.");
        }
    }

    if (soundBtn) {
        soundBtn.addEventListener("click", function () {
            soundEnabled = !soundEnabled;
            soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
        });
    }

    // Play sound on button clicks, except the sound toggle itself
    document.querySelectorAll("button, .btn").forEach(function (element) {
        if (element.id !== "soundBtn") {
            element.addEventListener("click", playClickSound);
        }
    });


    // 4. Mobile Navigation
    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("open");

            menuBtn.textContent =
                navbar.classList.contains("open") ? "✕" : "☰";
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("open");
                menuBtn.textContent = "☰";
            });
        });
    }


    // 5. Scroll Progress and Back to Top
    const scrollProgress = document.getElementById("scrollProgress");
    const topBtn = document.getElementById("topBtn");

    function handleScroll() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const scrollPercentage = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        if (scrollProgress) {
            scrollProgress.style.width = scrollPercentage + "%";
        }

        if (topBtn) {
            topBtn.style.display = window.scrollY > 300 ? "block" : "none";
        }
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    if (topBtn) {
        topBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 6. Scroll Reveal Animation
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    // 7. Detailed Project Pop-up
    const modal = document.getElementById("projectModal");
    const modalTitle = document.getElementById("modalTitle");

    const modalOverview = document.getElementById("modalOverview");
    const modalObjective = document.getElementById("modalObjective");
    const modalFeatures = document.getElementById("modalFeatures");
    const modalTechnologies = document.getElementById("modalTechnologies");
    const modalLearning = document.getElementById("modalLearning");

    const modalClose = document.getElementById("modalClose");

    const detailButtons = document.querySelectorAll(".details-btn");

    detailButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (!modal) return;

            if (modalTitle) {
                modalTitle.textContent = button.dataset.title || "";
            }

            if (modalOverview) {
                modalOverview.textContent = button.dataset.overview || "";
            }

            if (modalObjective) {
                modalObjective.textContent = button.dataset.objective || "";
            }

            if (modalLearning) {
                modalLearning.textContent = button.dataset.learning || "";
            }

            if (modalFeatures) {
                modalFeatures.innerHTML = "";

                (button.dataset.features || "").split("|").forEach(function (feature) {
                    if (!feature.trim()) return;

                    const li = document.createElement("li");
                    li.textContent = feature;
                    modalFeatures.appendChild(li);
                });
            }

            if (modalTechnologies) {
                modalTechnologies.innerHTML = "";

                (button.dataset.technologies || "").split("|").forEach(function (technology) {
                    if (!technology.trim()) return;

                    const li = document.createElement("li");
                    li.textContent = technology;
                    modalTechnologies.appendChild(li);
                });
            }

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
        });

    });

    function closeModal() {

        if (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        }

    }

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeModal();
            }

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });


});
