/* =========================================================
   FINANCE FUSION HUB
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   SUPABASE CONFIGURATION
========================================================= */

const SUPABASE_URL =
    "https://eovgrxhrhqqynjnazwkr.supabase.co";

const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdmdyeGhyaHFxeW5qbmF6d2tyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwNTU2MDIsImV4cCI6MjEwMTYzMTYwMn0.t5aV-sz3631Jr11fq9Cp-UyxWFT--oSdMq6vDgOdooU";

let supabaseClient = null;


/* =========================================================
   INITIALIZE SUPABASE
========================================================= */

function initializeSupabase() {

    if (!window.supabase) {
        console.error("Supabase library was not loaded.");
        return;
    }

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        console.error("Supabase URL or anon key is missing.");
        return;
    }

    try {

        supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );

        window.financeFusionSupabase = supabaseClient;

        console.log("Supabase initialized successfully.");

    } catch (error) {

        console.error(
            "Supabase initialization failed:",
            error
        );

    }
}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    if (window.supabase) {
        initializeSupabase();
    }

    initializeAOS();
    initializeMobileMenu();
    initializeMobileDropdown();
    initializeHeaderScroll();
    initializeCounters();
    initializeScrollReveal();
    initializeFAQ();
    initializeSmoothScrolling();
    initializeConsultationForm();
    initializeInsuranceQuoteForm();
    initializeConsultationDate();
    initializeCurrentYear();

});


/* =========================================================
   AOS ANIMATIONS
========================================================= */

function initializeAOS() {

    if (typeof AOS === "undefined") {
        return;
    }

    AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 80
    });

}


/* =========================================================
   MOBILE MENU
========================================================= */

function initializeMobileMenu() {

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.getElementById("nav-links");

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen =
            navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });


    /* Close menu when normal link is clicked */

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            const parent =
                link.parentElement;

            if (
                parent &&
                parent.classList.contains("dropdown")
            ) {
                return;
            }

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    /* Close menu when clicking outside */

    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* =========================================================
   MOBILE DROPDOWN
========================================================= */

function initializeMobileDropdown() {

    const dropdowns =
        document.querySelectorAll(".dropdown");

    dropdowns.forEach(function (dropdown) {

        const link =
            dropdown.querySelector(":scope > a");

        if (!link) {
            return;
        }

        link.addEventListener("click", function (event) {

            if (window.innerWidth <= 900) {

                event.preventDefault();

                dropdown.classList.toggle("active");

            }

        });

    });

}


/* =========================================================
   HEADER SCROLL EFFECT
========================================================= */

function initializeHeaderScroll() {

    const header =
        document.querySelector(".header");

    if (!header) {
        return;
    }

    function updateHeader() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

}


/* =========================================================
   STATISTICS COUNTERS
========================================================= */

function initializeCounters() {

    const counters =
        document.querySelectorAll(".counter");

    if (!counters.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {

        counters.forEach(function (counter) {

            const target =
                Number(counter.dataset.target || 0);

            counter.textContent =
                target.toLocaleString();

        });

        return;
    }

    const observer =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const counter =
                        entry.target;

                    const target =
                        Number(
                            counter.dataset.target || 0
                        );

                    animateCounter(
                        counter,
                        target
                    );

                    observer.unobserve(counter);

                });

            },
            {
                threshold: 0.5
            }
        );

    counters.forEach(function (counter) {

        observer.observe(counter);

    });

}


/* =========================================================
   COUNTER ANIMATION
========================================================= */

function animateCounter(counter, target) {

    const duration = 1800;

    const startTime =
        performance.now();

    function update(currentTime) {

        const elapsed =
            currentTime - startTime;

        const progress =
            Math.min(
                elapsed / duration,
                1
            );

        const eased =
            1 - Math.pow(
                1 - progress,
                3
            );

        const current =
            Math.floor(
                eased * target
            );

        counter.textContent =
            current.toLocaleString();

        if (progress < 1) {

            requestAnimationFrame(update);

        } else {

            counter.textContent =
                target.toLocaleString();

        }

    }

    requestAnimationFrame(update);

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

function initializeScrollReveal() {

    const elements =
        document.querySelectorAll(".reveal");

    if (!elements.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {

        elements.forEach(function (element) {

            element.classList.add("active");

        });

        return;
    }

    const observer =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("active");

                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.15
            }
        );

    elements.forEach(function (element) {

        observer.observe(element);

    });

}


/* =========================================================
   FAQ ACCORDION
========================================================= */

function initializeFAQ() {

    const faqItems =
        document.querySelectorAll(".faq-item");

    if (!faqItems.length) {
        return;
    }

    faqItems.forEach(function (item) {

        const question =
            item.querySelector(".faq-question");

        if (!question) {
            return;
        }

        question.setAttribute(
            "role",
            "button"
        );

        question.setAttribute(
            "tabindex",
            "0"
        );


        function toggleFAQ() {

            const isActive =
                item.classList.contains("active");

            faqItems.forEach(function (faq) {

                faq.classList.remove("active");

            });

            if (!isActive) {

                item.classList.add("active");

            }

        }


        question.addEventListener(
            "click",
            toggleFAQ
        );


        question.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    toggleFAQ();

                }

            }
        );

    });

}


/* =========================================================
   SMOOTH SCROLLING
========================================================= */

function initializeSmoothScrolling() {

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const targetID =
                        link.getAttribute("href");

                    if (
                        !targetID ||
                        targetID === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetID
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        });

}


/* =========================================================
   CONSULTATION FORM
========================================================= */

function initializeConsultationForm() {

    const form =
        document.getElementById(
            "consultationForm"
        );

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            /* Check Supabase */

            if (!supabaseClient) {

                showFormMessage(
                    form,
                    "error",
                    "The booking system is temporarily unavailable. Please try again shortly."
                );

                console.error(
                    "Supabase client is not initialized."
                );

                return;
            }


            /* Get fields */

            const fullName =
                document
                    .getElementById("full_name")
                    ?.value
                    .trim();

            const email =
                document
                    .getElementById("email")
                    ?.value
                    .trim();

            const phone =
                document
                    .getElementById("phone")
                    ?.value
                    .trim();

            const service =
                document
                    .getElementById("service")
                    ?.value;

            const preferredDate =
                document
                    .getElementById("date")
                    ?.value || null;

            const preferredTime =
                document
                    .getElementById("time")
                    ?.value || null;

            const message =
                document
                    .getElementById("message")
                    ?.value
                    .trim() || null;


            /* Validate */

            if (
                !fullName ||
                !email ||
                !phone ||
                !service
            ) {

                showFormMessage(
                    form,
                    "error",
                    "Please complete all required fields."
                );

                return;
            }


            if (!isValidEmail(email)) {

                showFormMessage(
                    form,
                    "error",
                    "Please enter a valid email address."
                );

                return;
            }


            /* Submit button */

            const button =
                form.querySelector(
                    'button[type="submit"]'
                );

            const originalHTML =
                button
                    ? button.innerHTML
                    : "";


            if (button) {

                button.disabled = true;

                button.innerHTML = `
                    <i class="fas fa-spinner fa-spin"></i>
                    Sending Request...
                `;

            }


            try {

                const { error } =
                    await supabaseClient
                        .from("consultations")
                        .insert([
                            {
                                full_name: fullName,
                                email: email,
                                phone: phone,
                                service: service,
                                preferred_date:
                                    preferredDate,
                                preferred_time:
                                    preferredTime,
                                message: message
                            }
                        ]);


                if (error) {

                    console.error(
                        "Consultation submission error:",
                        error
                    );

                    showFormMessage(
                        form,
                        "error",
                        "We could not submit your request. Please try again."
                    );

                    return;
                }


                /* Success */

                showFormMessage(
                    form,
                    "success",
                    "Thank you! Your consultation request has been received. We will contact you shortly."
                );

                form.reset();


            } catch (error) {

                console.error(
                    "Unexpected consultation error:",
                    error
                );

                showFormMessage(
                    form,
                    "error",
                    "Something went wrong. Please try again."
                );


            } finally {

                if (button) {

                    button.disabled = false;

                    button.innerHTML =
                        originalHTML;

                }

            }

        }
    );

}


/* =========================================================
   INSURANCE QUOTE FORM
========================================================= */

function initializeInsuranceQuoteForm() {

    const form =
        document.getElementById("quoteForm");

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            if (!supabaseClient) {

                showFormMessage(
                    form,
                    "error",
                    "The quote system is temporarily unavailable."
                );

                return;
            }


            const getValue =
                function (id) {

                    return (
                        document
                            .getElementById(id)
                            ?.value
                            .trim() || null
                    );

                };


            const quoteData = {

                full_name:
                    getValue("full_name"),

                phone:
                    getValue("phone"),

                email:
                    getValue("email"),

                insurance_type:
                    getValue("insurance_type"),

                vehicle_make:
                    getValue("vehicle_make"),

                vehicle_model:
                    getValue("vehicle_model"),

                vehicle_year:
                    getValue("vehicle_year"),

                vehicle_value:
                    getValue("vehicle_value"),

                cover_type:
                    getValue("cover_type"),

                notes:
                    getValue("notes")

            };


            if (
                !quoteData.full_name ||
                !quoteData.phone ||
                !quoteData.email ||
                !quoteData.insurance_type
            ) {

                showFormMessage(
                    form,
                    "error",
                    "Please complete all required fields."
                );

                return;
            }


            if (!isValidEmail(quoteData.email)) {

                showFormMessage(
                    form,
                    "error",
                    "Please enter a valid email address."
                );

                return;
            }


            const button =
                form.querySelector(
                    'button[type="submit"]'
                );

            const originalHTML =
                button
                    ? button.innerHTML
                    : "";


            if (button) {

                button.disabled = true;

                button.innerHTML = `
                    <i class="fas fa-spinner fa-spin"></i>
                    Submitting Quote...
                `;

            }


            try {

                const { error } =
                    await supabaseClient
                        .from("insurance_quotes")
                        .insert([
                            quoteData
                        ]);


                if (error) {

                    console.error(
                        "Insurance quote error:",
                        error
                    );

                    showFormMessage(
                        form,
                        "error",
                        "We could not submit your quote. Please try again."
                    );

                    return;
                }


                showFormMessage(
                    form,
                    "success",
                    "Your insurance quote request has been submitted successfully. We will contact you shortly."
                );

                form.reset();


            } catch (error) {

                console.error(
                    "Unexpected quote error:",
                    error
                );

                showFormMessage(
                    form,
                    "error",
                    "Something went wrong. Please try again."
                );


            } finally {

                if (button) {

                    button.disabled = false;

                    button.innerHTML =
                        originalHTML;

                }

            }

        }
    );

}


/* =========================================================
   FORM MESSAGE
========================================================= */

function showFormMessage(form, type, message) {

    let messageBox =
        form.querySelector(".form-message");

    if (!messageBox) {

        messageBox =
            document.createElement("div");

        messageBox.className =
            "form-message";

        form.appendChild(messageBox);

    }

    messageBox.className =
        `form-message ${type}`;

    messageBox.innerHTML = `
        <i class="fas ${
            type === "success"
                ? "fa-circle-check"
                : "fa-circle-exclamation"
        }"></i>

        <span>${message}</span>
    `;

    messageBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
    );

}


/* =========================================================
   CONSULTATION DATE
========================================================= */

function initializeConsultationDate() {

    const dateInput =
        document.getElementById("date");

    if (!dateInput) {
        return;
    }

    const today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Nairobi',
        year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());

    dateInput.min = today;

}


/* =========================================================
   CURRENT YEAR
========================================================= */

function initializeCurrentYear() {

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );

    yearElements.forEach(
        function (element) {

            element.textContent =
                new Date().getFullYear();

        }
    );

}


/* =========================================================
   WINDOW RESIZE
========================================================= */

window.addEventListener(
    "resize",
    function () {

        if (window.innerWidth > 900) {

            const navLinks =
                document.getElementById(
                    "nav-links"
                );

            const menuToggle =
                document.getElementById(
                    "menu-toggle"
                );

            if (navLinks) {

                navLinks.classList.remove(
                    "active"
                );

            }

            if (menuToggle) {

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }

    }
);