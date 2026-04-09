// --- 1. Event Handling (onClick) & Button Interaction ---

// Theme Toggle Feature
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if(document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Light Mode';
    } else {
        themeBtn.textContent = 'Toggle Theme';
    }
});

// Simple Alert Greeting
const greetingBtn = document.getElementById('greeting-btn');
greetingBtn.addEventListener('click', () => {
    alert("Thanks for checking out my portfolio! Feel free to leave a message in the contact section.");
});


// --- 2. Mouse Events (onmouseover / onmouseout) ---

// These functions are triggered by the inline HTML attributes on the project cards
function hoverEffect(element) {
    element.style.transform = "translateY(-10px)";
    element.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
}

function removeHoverEffect(element) {
    element.style.transform = "translateY(0)";
    element.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
}


// --- 3. Form Validation ---

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', function(event) {
    // Prevent the form from refreshing the page
    event.preventDefault(); 

    // Grab the values from the inputs
    const nameValue = document.getElementById('name').value.trim();
    const emailValue = document.getElementById('email').value.trim();

    // Reset feedback styles
    formFeedback.style.marginTop = "10px";
    formFeedback.style.fontWeight = "bold";

    // Validation Logic
    if (nameValue === "" || emailValue === "") {
        formFeedback.textContent = "Error: Please fill out both your name and email.";
        formFeedback.style.color = "red";
    } 
    else if (!emailValue.includes("@") || !emailValue.includes(".")) {
        formFeedback.textContent = "Error: Please enter a valid email address.";
        formFeedback.style.color = "red";
    } 
    else {
        formFeedback.textContent = `Success! Thank you, ${nameValue}. Your message has been sent.`;
        formFeedback.style.color = "green";
        
        // Clear the form fields after successful submission
        contactForm.reset();
    }
});