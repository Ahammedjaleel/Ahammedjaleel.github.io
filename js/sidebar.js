
const sidebarHTML = `
<aside class="sidebar">

    <a href="index.html">
        <i class="fa-solid fa-house"></i> Home
    </a>

    <h3>INDUSTRIES</h3>

    <a href="industries/travel-tourism.html">Travel & Tourism</a>
    <a href="industries/rent-a-car.html">Rent-a-Car</a>
    <a href="industries/logistics.html">Logistics & Transportation</a>
    <a href="industries/construction.html">Construction</a>
    <a href="industries/trading.html">Trading & Distribution</a>

    <h3>DEPARTMENTS</h3>

    <a href="departments/finance.html">Finance & Accounts</a>
    <a href="departments/hr.html">Human Resources</a>
    <a href="departments/sales.html">Sales & Marketing</a>
    <a href="departments/production.html">Production</a>
    <a href="departments/procurement.html">Supply Chain & Stock</a>

    <h3>AUTOMATION SOLUTIONS</h3>

    <a href="index.html#document-automation">Document Automation</a>
    <a href="index.html#workflow-automation">Workflow Automation</a>
    <a href="index.html#ai-automation">AI Automation</a>
    <a href="index.html#system-integration">System Integration</a>

    <h3>AUTOMATION INSIGHTS</h3>


    <a href="index.html#when-automate">When Should You Automate?</a>
   
    <a href="index.html#automation-myths">Automation Myths & Misconceptions</a>

    <h3>CONTACT</h3>

    <a href="index.html#contact">
        <i class="fa-regular fa-envelope"></i> Contact Me
    </a>

</aside>
`;

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("common-sidebar");

    if (!container) return;

    // Detect project root
    const projectRoot =
        window.location.pathname.includes("/departments/") ||
        window.location.pathname.includes("/industries/")
            ? "../"
            : "";

    // Insert common sidebar
    container.innerHTML = sidebarHTML;

    // Correct sidebar links automatically
    const links = container.querySelectorAll(".sidebar a");

    links.forEach(function (link) {

        const originalHref = link.getAttribute("href");

        if (originalHref && !originalHref.startsWith("http")) {
            link.setAttribute("href", projectRoot + originalHref);
        }

    });

    // Create mobile menu button
    const header = document.querySelector(".header");

    if (header && !document.querySelector(".sidebar-toggle")) {

        const menuButton = document.createElement("button");

        menuButton.className = "sidebar-toggle";
        menuButton.type = "button";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

        header.insertBefore(menuButton, header.firstChild);

        // Toggle sidebar
        menuButton.addEventListener("click", function () {

            const isOpen = document.body.classList.toggle("sidebar-open");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Create background overlay
        const overlay = document.createElement("div");

        overlay.className = "sidebar-overlay";

        container.appendChild(overlay);

        // Close sidebar when overlay is clicked
        overlay.addEventListener("click", closeSidebar);

        // Close sidebar when a menu item is selected
        links.forEach(function (link) {

            link.addEventListener("click", function () {
                closeSidebar();
            });

        });

        // Close sidebar using Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeSidebar();
            }

        });

        function closeSidebar() {

            document.body.classList.remove("sidebar-open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    }

});
