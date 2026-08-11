document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = parseInt(counter.dataset.target, 10);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 100));

            function update() {

                current += increment;

                if (current >= target) {

                    current = target;

                }

                if (target >= 1000) {

                    counter.textContent = current.toLocaleString();

                } else {

                    counter.textContent = current;

                }

                if (current < target) {

                    requestAnimationFrame(update);

                }

            }

            update();

            observer.unobserve(counter);

        });

    }, {

        threshold:0.5

    });

    counters.forEach(counter => observer.observe(counter));

});