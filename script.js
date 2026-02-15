const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");

startScreen.addEventListener("click", () => {
    startScreen.style.display = "none";
    mainContent.classList.remove("hidden");
    mainContent.classList.add("show");
    music.play();
});
