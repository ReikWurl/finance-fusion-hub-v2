/*==================================================
 FINANCE FUSION HUB
 NAVIGATION.JS
==================================================*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
      ELEMENTS
    =========================================*/

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const dropdown = document.querySelector(".dropdown");
    const dropdownLink = dropdown ? dropdown.querySelector("a") : null;
    const header = document.querySelector(".header");

    /*=========================================
      MOBILE MENU
    =========================================*/

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                navLinks.classList.contains("active")
            );

        });

    }

    /*=========================================
      CLOSE MOBILE MENU
    =========================================*/

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            if (navLinks) {

                navLinks.classList.remove("active");

            }

            if (menuToggle) {

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    });

    /*=========================================
      MOBILE DROPDOWN
    =========================================*/

    if (dropdown && dropdownLink) {

        dropdownLink.addEventListener("click", function (e) {

            if (window.innerWidth <= 992) {

                e.preventDefault();

                dropdown.classList.toggle("open");

            }

        });

    }

    /*=========================================
      ACTIVE PAGE
    =========================================*/

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        if (
            href === currentPage ||
            (currentPage === "" && href === "index.html")
        ) {

            link.classList.add("active");

        }

    });

    /*=========================================
      STICKY HEADER SHADOW
    =========================================*/

    function headerScroll() {

        if (!header) return;

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", headerScroll);

    headerScroll();

});