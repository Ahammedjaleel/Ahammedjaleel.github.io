document.addEventListener("DOMContentLoaded", function () {
    const menuLinks = document.querySelectorAll(".sidebar a[href^='#']");
    const homeContent = document.getElementById("home-content");
    const destinations = document.getElementById("menu-destinations");
    const destinationSections = document.querySelectorAll(".menu-placeholder");

    function showPage(targetId) {
        destinationSections.forEach(function (section) {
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
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            event.preventDefault();

            menuLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
            window.history.pushState(null, "", targetId);
            showPage(targetId);
        });
    });

    window.addEventListener("popstate", function () {
        const targetId = window.location.hash || "#home";
        menuLinks.forEach(function (item) {
            item.classList.toggle("active", item.getAttribute("href") === targetId);
        });
        showPage(targetId);
    });

    const exploreButton = document.querySelector(".hero button");

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            const featured = document.getElementById("featured");
            if (featured) {
                featured.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }

    const initialPage = window.location.hash || "#home";
    menuLinks.forEach(function (item) {
        item.classList.toggle("active", item.getAttribute("href") === initialPage);
    });
    showPage(initialPage);
});
