/*==================================================
SCROLL PROGRESS BAR
==================================================*/

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    if(!progressBar) return;

    const scrollTop = document.documentElement.scrollTop;

    const height = document.documentElement.scrollHeight -
                   document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;

    progressBar.style.width = progress + "%";

});