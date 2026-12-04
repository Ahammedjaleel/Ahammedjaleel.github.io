
document.addEventListener("DOMContentLoaded", function () {

    // 1. HOMEPAGE MENU NAVIGATION

    const menuLinks = document.querySelectorAll(
        ".sidebar a[href*='#']"
    );

    const homeContent = document.getElementById("home-content");
    const destinations = document.getElementById("menu-destinations");
    const destinationSections = document.querySelectorAll(".menu-placeholder");

    if (homeContent && destinations) {

        function showPage(targetId) {

            destinationSections.forEach(section => {
                section.classList.remove("category-visible");
            });

            if (targetId === "#home") {
                homeContent.style.display = "block";
                destinations.style.display = "none";
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                homeContent.style.display = "none";
                destinations.style.display = "block";

                target.classList.add("category-visible");

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }

        menuLinks.forEach(link => {

            link.addEventListener("click", function (event) {

                const url = new URL(this.href);

                // Ignore links pointing to other HTML pages
                if (url.pathname !== window.location.pathname) {
                    return;
                }

                const targetId = url.hash;

                if (!targetId) return;

                event.preventDefault();

                menuLinks.forEach(item => {
                    item.classList.remove("active");
                });

                this.classList.add("active");

                history.pushState(null, "", targetId);

                showPage(targetId);

            });

        });

        window.addEventListener("popstate", function () {
            showPage(window.location.hash || "#home");
        });

        showPage(window.location.hash || "#home");
    }


    // 2. HERO BUTTON

    const exploreButton = document.querySelector(".hero button");

    if (exploreButton) {

        exploreButton.addEventListener("click", function () {

            const featured = document.getElementById("featured");

            if (featured) {
                featured.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }


    // 3. HOMEPAGE INDUSTRIES AND DEPARTMENTS NAVIGATION

    const homeCards = document.querySelectorAll(".home-card h3 a");

    homeCards.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (
                targetId === "#industries-menu" ||
                targetId === "#departments-menu"
            ) {

                event.preventDefault();

                const target = document.getElementById(
                    targetId.substring(1)
                );

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }

            }

        });

    });

});
