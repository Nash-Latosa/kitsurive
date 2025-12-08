const page = document.querySelector(".phone");


const pages = [
    "cpr.html",
    "burn.html",
    "bleeding.html",
    "poison.html",
    "fractured.html",
    "sprain.html",
    "choking.html",
    "heat.html",
    "hypothermia.html",
    "nosebleed.html",
    "shock.html",
    "snakebite.html",
];


const currentPage = window.location.pathname.split("/").pop();


const index = pages.indexOf(currentPage);


const previousPage = pages[(index - 1 + pages.length) % pages.length];
const nextPage = pages[(index + 1) % pages.length];


document.querySelector(".arrow.left").addEventListener("click", () => {
    page.classList.add("slide-right");
    setTimeout(() => {
        window.location.href = previousPage;
    }, 450);
});


document.querySelector(".arrow.right").addEventListener("click", () => {
    page.classList.add("slide-left");
    setTimeout(() => {
        window.location.href = nextPage;
    }, 450);
});
