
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

    <a href="index.html#what-is-business-automation">What Is Business Automation?</a>
    <a href="index.html#why-automate">Why Should Businesses Automate?</a>
    <a href="index.html#benefits-automation">Benefits of Automation</a>
    <a href="index.html#how-automation-works">How Automation Works</a>
    <a href="index.html#ai-vs-traditional">AI vs Traditional Automation</a>
    <a href="index.html#when-automate">When Should You Automate?</a>
    <a href="index.html#common-processes">Common Business Processes to Automate</a>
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

    // Detect the root project folder
    const projectRoot = window.location.pathname.includes("/departments/") ||
                        window.location.pathname.includes("/industries/")
        ? "../"
        : "";

    // Insert common sidebar
    container.innerHTML = sidebarHTML;

    // Correct links automatically based on current folder
    const links = container.querySelectorAll(".sidebar a");

    links.forEach(function (link) {

        const originalHref = link.getAttribute("href");

        if (originalHref && !originalHref.startsWith("http")) {
            link.setAttribute("href", projectRoot + originalHref);
        }

    });

});
