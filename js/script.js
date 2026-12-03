document.addEventListener("DOMContentLoaded", function () {
    const menuLinks = document.querySelectorAll(".sidebar a[href^='#']");

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                document.querySelectorAll(".sidebar a").forEach(function (item) {
                    item.classList.remove("active");
                });

                this.classList.add("active");

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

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
});
