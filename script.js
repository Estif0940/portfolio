// DOM Elements
const themeToggle = document.querySelector(".theme-toggle")
const toggleBall = document.querySelector(".toggle-ball")
const hamburger = document.querySelector(".hamburger")
const navLinks = document.querySelector(".nav-links")
const scrollTop = document.querySelector(".scroll-top")
const filterBtns = document.querySelectorAll(".filter-btn")
const projectItems = document.querySelectorAll(".project-item")
const contactForm = document.getElementById("contactForm")
const newsletterForm = document.getElementById("newsletterForm")

// Theme Toggle
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme)
  localStorage.setItem("theme", theme)
}

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme") || "light"
setTheme(savedTheme)

// Toggle theme when clicked
themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "light" ? "dark" : "light"
  setTheme(newTheme)
})

// Mobile Menu Toggle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navLinks.classList.toggle("active")
})

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navLinks.classList.remove("active")
  })
})

// Scroll to top button
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTop.classList.add("active")
  } else {
    scrollTop.classList.remove("active")
  }
})

scrollTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Project Filtering
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((btn) => btn.classList.remove("active"))

    // Add active class to clicked button
    btn.classList.add("active")

    const filter = btn.getAttribute("data-filter")

    projectItems.forEach((item) => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block"
      } else {
        item.style.display = "none"
      }
    })
  })
})

// Form Submission (Contact Form)
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form values
  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const subject = document.getElementById("subject").value
  const message = document.getElementById("message").value

  // Here you would typically send the form data to a server
  // For this example, we'll just log it to the console
  console.log("Contact Form Submission:", { name, email, subject, message })

  // Show success message (you can replace this with your own UI feedback)
  alert("Thank you for your message! I will get back to you soon.")

  // Reset form
  contactForm.reset()
})

// Form Submission (Newsletter Form)
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get email value
  const email = newsletterForm.querySelector('input[type="email"]').value

  // Here you would typically send the email to a server
  console.log("Newsletter Subscription:", email)

  // Show success message
  alert("Thank you for subscribing to my newsletter!")

  // Reset form
  newsletterForm.reset()
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()

    const targetId = this.getAttribute("href")
    const targetElement = document.querySelector(targetId)

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Adjust for header height
        behavior: "smooth",
      })
    }
  })
})
// Add animation on scroll
const animateOnScroll = () => {
  const sections = document.querySelectorAll("section")

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top
    const windowHeight = window.innerHeight

    if (sectionTop < windowHeight * 0.75) {
      section.classList.add("animate")
    }
  })
}

window.addEventListener("scroll", animateOnScroll)
animateOnScroll() // Run once on page load
