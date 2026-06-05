// const box = document.querySelector(".main-cont");

// const click1 = document.querySelector("#c1");
// const click2 = document.querySelector("#c2");
// const click3 = document.querySelector("#c3");
// const click4 = document.querySelector("#c4");
// const click5 = document.querySelector("#c5");




// click1.addEventListener('click' ,() => {
//     box.style.backgroundColor = "lightcoral";
// })

// click2.addEventListener('click' ,() => {
//     box.style.backgroundColor = "lightgreen";
// })
// click3.addEventListener('click' ,() => {
//     box.style.backgroundColor = "lightskyblue";
// })
// click4.addEventListener('click' ,() => {
//     box.style.backgroundColor = "pink";
// })
// click5.addEventListener('click' ,() => {
//     box.style.backgroundColor = "mediumslateblue";
// })

const box = document.querySelector(".main-cont");
const buttons = document.querySelectorAll(".click");

// Loop through all buttons
buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        // e.target refers directly to the specific button that was clicked
        const clickedButton = e.target;
        
        // Dynamically fetch the background color of the clicked button
        const color = window.getComputedStyle(clickedButton).backgroundColor;
        
        // Apply it to the main container
        box.style.backgroundColor = color;
    });
});

   