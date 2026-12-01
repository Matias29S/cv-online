const header = document.querySelector("header");
const botonImprimir = document.querySelector("#imprimir");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

botonImprimir.addEventListener("click", () => {
    window.print();
});
