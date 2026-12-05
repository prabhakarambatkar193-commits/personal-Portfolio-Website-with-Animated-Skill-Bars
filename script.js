// Select Skills Section
const skillsSection = document.querySelector("#skills");

// Select All Skill Progress Bars
const skillBars = document.querySelectorAll(".skill-progress");

// Function to Animate Skill Bars
function animateSkills() {

    const sectionPosition = skillsSection.getBoundingClientRect().top;

    const screenPosition = window.innerHeight;

    // Check if Skills Section is Visible
    if (sectionPosition < screenPosition) {

        skillBars.forEach(function(bar) {

            const targetWidth = bar.getAttribute("data-width");

            bar.style.setProperty("--skill-width", targetWidth);

            bar.classList.add("active");

        });

        // Remove Scroll Event After Animation
        window.removeEventListener("scroll", animateSkills);
    }
}

// Detect Scroll
window.addEventListener("scroll", animateSkills);

// Check on Page Load
animateSkills();