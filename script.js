// Globala variabler för att komma åt elementen i HTML-koden
// Här använder jag olika metoder för att hämta elementen enligt uppgiften.

// Hämtar checkboxen via dess unika ID.
const checkbox = document.getElementById("divStyle");

// Hämtar alla textrutor baserat på klassnamnet "textfield".
// Detta skapar en lista (HTMLCollection) som vi kan loopa igenom senare.
const textfields = document.getElementsByClassName("textfield"); 

// Hämtar knappen via taggnamnet. Eftersom det kan finnas flera knappar
// väljer jag den första i listan [0].
const button = document.getElementsByTagName("button")[0];

// Hämtar div-elementet (resultatrutan) med querySelector och ID-selektorn.
const displayDiv = document.querySelector("#displayBox");


// ----------------------------------------------------------------------
// Funktion: Hanterar inmatning i textfälten
// ----------------------------------------------------------------------
function handleInput(e) {
    // Loggar elementet som triggade eventet för felsökning
    console.log("Interaktion skedde med:", e.target);

    // Sparar undan namnet på fältet för att kunna kontrollera det
    const inputName = e.target.name;

    // Vi vill bara uppdatera texten i rutan om användaren skriver i "content"-fältet
    if (inputName === "content") {
        displayDiv.innerHTML = e.target.value;
    }
}


// ----------------------------------------------------------------------
// Eventlyssnare
// ----------------------------------------------------------------------

// 1. Checkboxen: Ändrar bakgrundsfärg när man klickar i/ur rutan
checkbox.addEventListener("change", function() {
    // Vi hämtar färgvärdet från det första textfältet i vår lista (index 0 är färg-fältet)
    const colorInput = textfields[0].value; 
    
    // Applicerar färgen på div-elementet
    displayDiv.style.backgroundColor = colorInput;
});


// 2. Textfälten: Kopplar funktionen till alla textrutor
// Eftersom "textfields" är en lista måste vi loopa igenom den.
for (let i = 0; i < textfields.length; i++) {
    // Jag lägger på lyssnare för både direkt inmatning (input) och när man lämnar fältet (blur)
    textfields[i].addEventListener("input", handleInput); 
    textfields[i].addEventListener("blur", handleInput);
}


// 3. Knappen: Tar bort rutan helt vid klick
button.addEventListener("click", function() {
    // Raderar elementet från DOM-trädet
    displayDiv.remove(); 
});
