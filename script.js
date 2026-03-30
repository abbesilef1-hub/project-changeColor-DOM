document.addEventListener("DOMContentLoaded", () => {
var changeColorBtn=document.getElementById("changeColorBtn");
var box1=document.getElementById("box1");
var colorPicker=document.getElementById("colorPicker");

// changeColorBtn.addEventListener("input", function getRandomColor(){
//     box1.style.backgroundColor = colorPicker.value;
// })

// function getRandomColor() {
//     console.log(colorPicker.value);
//     box1.style.backgroundColor = colorPicker.value;
// }
// changeColorBtn.addEventListener("click", getRandomColor);

changeColorBtn.addEventListener("click", () => {
        // récupère la couleur choisie
        const color = colorPicker.value; 
        // pour test     
        console.log("Couleur sélectionnée :", color); 
        // applique au container
        box1.style.background = color;   
    });
});

// box1.style.background = `linear-gradient(135deg, ${color}, ${color}), linear-gradient(135deg, #f5c6ec, #f9e79f, #a3d5ff, #c2f0c2)`;
// box1.style.backgroundBlendMode = "multiply";


