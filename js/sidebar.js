
const sidebarHTML = `
<aside class="sidebar">

    <a href="index.html">
        <i class="fa-solid fa-house"></i> Home
    </a>

    <h3>INDUSTRIES</h3>

    <a href="industries/travel-tourism.html">Travel & Tourism</a>
    <a href="industries/rent-a-car.html">Car Rental, Transportation & Logistics</a>
    <a href="industries/construction.html">Construction & Real Estate</a>
    <a href="industries/trading.html">Trading & Distribution</a>

    <h3>BUSINESS FUNCTIONS</h3>

    <a href="departments/finance.html">Finance & Accounts</a>
    <a href="departments/hr.html">Human Resources</a>
    <a href="departments/sales.html">Sales & Marketing</a>
    <a href="departments/procurement.html">Operations, Supply Chain & Production</a>

    <h3>FEATURED SOLUTIONS & ANALYTICS</h3>

    <a href="featuredautomation/whatsapp.html">
        <i class="fa-brands fa-whatsapp"></i> WhatsApp Automation
    </a>

    <a href="powerbi.html">
        <i class="fa-solid fa-chart-line"></i> Power BI
    </a>

    <h3>RESOURCES</h3>

    <a href="insights/insights.html">
        <i class="fa-solid fa-lightbulb"></i> When Should You Automate?
    </a>

    <h3>CONTACT</h3>

    <a href="contact.html">
        <i class="fa-regular fa-address-card"></i> About Me & Contact
    </a>

</aside>
`;


document.addEventListener("DOMContentLoaded", function () {

    // Find sidebar container
    const container = document.getElementById("common-sidebar");

    if (!container) {
        console.error("Sidebar container #common-sidebar was not found.");
        return;
    }

    // Find the page header
    let header = document.querySelector(".header") ||
                 document.querySelector("header");

    // Create a header if the page does not have one
    if (!header) {
        header = document.createElement("header");
        header.className = "header";
        container.parentNode.insertBefore(header, container);
    }

    // Determine whether the page is inside a subfolder
    const currentPath = window.location.pathname;

    const isSubfolderPage =
        /\/(departments|industries|featuredautomation|insights)\//.test(currentPath);

    const projectRoot = isSubfolderPage ? "../" : "";

    // Insert sidebar
    container.innerHTML = sidebarHTML;

    // Correct sidebar links
    const links = container.querySelectorAll(".sidebar a");

    links.forEach(function (link) {

        const originalHref = link.getAttribute("href");

        if (originalHref && !originalHref.startsWith("http")) {
            link.setAttribute("href", projectRoot + originalHref);
        }

    });


    // Create MENU button if it does not already exist
    let menuButton = document.querySelector(".sidebar-toggle");

    if (!menuButton) {

        menuButton = document.createElement("button");

        menuButton.className = "sidebar-toggle";
        menuButton.type = "button";

        header.insertBefore(menuButton, header.firstChild);

    }


    // Create overlay
    let overlay = container.querySelector(".sidebar-overlay");

    if (!overlay) {

        overlay = document.createElement("div");
        overlay.className = "sidebar-overlay";

        container.appendChild(overlay);

    }


    // Detect mobile screen
    const mobileView = window.matchMedia("(max-width: 700px)");


    // Update MENU button
    function updateButton() {

        const isMobile = mobileView.matches;

        const isOpen = isMobile
            ? document.body.classList.contains("sidebar-open")
            : !document.body.classList.contains("sidebar-collapsed");

        menuButton.innerHTML = isMobile && isOpen
            ? '<i class="fa-solid fa-xmark"></i><span>CLOSE</span>'
            : '<i class="fa-solid fa-bars"></i><span>MENU</span>';

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    }


    // Close mobile menu
    function closeSidebar() {

        document.body.classList.remove("sidebar-open");

        updateButton();

    }


    // MENU button click
    menuButton.addEventListener("click", function () {

        if (mobileView.matches) {

            document.body.classList.toggle("sidebar-open");

        } else {

            document.body.classList.toggle("sidebar-collapsed");

        }

        updateButton();

    });


    // Close menu when clicking outside
    overlay.addEventListener("click", closeSidebar);


    // Close mobile menu after selecting a link
    links.forEach(function (link) {

        link.addEventListener("click", function () {

            if (mobileView.matches) {
                closeSidebar();
            }

        });

    });


    // Close mobile menu with Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && mobileView.matches) {
            closeSidebar();
        }

    });


    // Reset menu when changing screen size
    mobileView.addEventListener("change", function () {

        document.body.classList.remove("sidebar-open");
        document.body.classList.remove("sidebar-collapsed");

        updateButton();

    });


    // Initial button state
    updateButton();

});

function openSidebarSection(section) {

    const isMobile = window.matchMedia("(max-width: 700px)").matches;

    const sidebar = document.querySelector("#common-sidebar .sidebar");

    if (!sidebar) return;

    // Open mobile sidebar
    if (isMobile) {
        document.body.classList.add("sidebar-open");
    }

    // Find the relevant menu heading
    const headings = sidebar.querySelectorAll("h3");

    headings.forEach(function (heading) {

        if (
            section === "industries" &&
            heading.textContent.trim() === "INDUSTRIES"
        ) {

            heading.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        if (
            section === "departments" &&
            heading.textContent.trim() === "BUSINESS FUNCTIONS"
        ) {

            heading.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

}