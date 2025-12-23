
let images = [
    "farm4.PNG",
    "farm3.PNG",
    "ifarm.PNG"
];

let index = 0;

window.onload = function () {
    let slide = document.getElementById("slide");

    setInterval(function () {
        slide.src = images[index];
        index++;

        if (index === images.length) {
            index = 0;
        }
        
    }, 2500);
};


const subForm = document.getElementById('subscribeForm');
const feedback = document.getElementById('formFeedback');

subForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    
    if (email.includes("@")) {
        feedback.innerText = "Thank you for subscribing!";
        feedback.style.color = "green";
        subForm.reset();
    } else {
        feedback.innerText = "Please enter a valid email.";
        feedback.style.color = "red";
    }
});