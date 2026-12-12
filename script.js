
console.log("SkinAI Home Page Loaded Successfully");

// Highlight active navigation link

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link").forEach(link => {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }

});
