

const botaoMenu = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");


botaoMenu.addEventListener("click", () => {

    menu.classList.toggle("ativo");

    const menuAberto = menu.classList.contains("ativo");

    botaoMenu.setAttribute("aria-expanded", menuAberto);

    botaoMenu.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

});


const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach((link) => {

    link.addEventListener("click", () => {

        menu.classList.remove("ativo");

        botaoMenu.setAttribute("aria-expanded", "false");

        botaoMenu.setAttribute("aria-label", "Abrir menu");

    });

});
