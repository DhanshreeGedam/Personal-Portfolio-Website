// Scroll Detection
let currentSlide = 0;
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const slides = document.querySelectorAll(".slide");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function validateForm() {
    let isValid = true;

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("subjectError").innerText = "";
    document.getElementById("messageError").innerText = "";

    // Validation
    // Name validation
    if (name === "") {
    document.getElementById("nameError").innerText = "**Please enter the Name";
    isValid = false;

    } else if (name.length <= 2 || name.length > 20) {
    document.getElementById("nameError").innerText = "**Name must be between 2 to 20 characters";
    isValid = false;

    } else if (!isNaN(name)) {
    document.getElementById("nameError").innerText = "**Only characters are allowed";
    isValid = false;
    }

    //email validation
    if (email === "") {
    document.getElementById("emailError").innerText = "**Please enter the Email id";
    isValid = false;

    } else if (email.indexOf('@') <= 0) {
    document.getElementById("emailError").innerText = "**@ is at an invalid position";
    isValid = false;

    } else if (
    email.charAt(email.length - 4) !== '.' &&
    email.charAt(email.length - 3) !== '.'
    ) {
    document.getElementById("emailError").innerText = "**Dot (.) is at an invalid position";
    isValid = false;
    }

    //subject validation
    if (subject === "") {
        document.getElementById("subjectError").innerText = "Subject is required";
        isValid = false;
    }

    //messgae validation
    if (message === "") {
        document.getElementById("messageError").innerText = "Message is required";
        isValid = false;
    }

    if (isValid) {
        alert("Message sent successfully!");
    }

    return isValid;
}


function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}
// Modal 
function openModal(title, tech) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalTech").innerText = tech;

    document.getElementById("projectModal").style.display = "block";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}

// Close modal when clicking outside
window.addEventListener("click", function (event) {
    const modal = document.getElementById("projectModal");
    if (event.target === modal) {
        closeModal();
    }
});
