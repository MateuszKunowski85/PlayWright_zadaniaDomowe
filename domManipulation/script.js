

// 1. Dodanie nowego elementu przy ładowaniu strony
// 2. Zmiana koloru paragrafu
// 3. Dla chętnych: pobierz element paragrafu nr 2.
// Pobierz element przycisku i uruchom na nim metodę addEventListener na zdarzenie ‚click’.
// W metodzie addEventListener zmień kolor przycisku.

const paragraphC = document.querySelector('#paragraph-for-button');

const button = document.querySelector("#changeColorBtn");

button.addEventListener("click", function () {
    
    paragraphC.style.color = "green"
    console.log("zmieniłem barwę")
    

});

const paragraphCur = document.querySelector('#paragraph-for-button');

paragraphCur.addEventListener("click", function () {
    
    paragraphCur.style.color = "blue"
    console.log("zmieniłem barwę raz jeszcze")
    

});

const pColorStyle = document.querySelector('p:first-child');

pColorStyle.addEventListener("click", function () {
    
    pColorStyle.style.color = "red"
    console.log("zmieniłem sobie barwę i wielkość")
    

});