// Configuration Constants - TEACHER PORTAL
const API_BASE_URL = "/api/v1"; 
const PROFILE_IMG = "teach.png"; // Teacher profile image

// Simulated Data Structure - TEACHER PROFILE DETAILS
const TEACHER_DATA = {
    name: "Mr. Teacher", // Updated Name
    id: "2045XXX", // Updated Teacher No
    email: "mr.teacher@school.edu", 
    subject: "Data Structure & COA", // Subject taught
    department: "Computer Science",
    phone: "+91 99999 88888", // Example phone detail
    profilePic: PROFILE_IMG
};

// GSAP Configuration
gsap.config({force3D: true});

// DOM Elements 
const splashScreen = document.querySelector(".splash-screen"); 
const toastContainer = document.querySelector(".toast-container"); 

// Utility: Simulated Toast Notification
function showToast(message, type = 'info') { 
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;
    
    // Auto-remove after 4 seconds
    toastContainer.appendChild(toast);
    gsap.fromTo(toast, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 0.3});
    setTimeout(() => {
        gsap.to(toast, {opacity: 0, y: -20, duration: 0.3, onComplete: () => toast.remove()});
    }, 4000);
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => { 
    if (document.body.classList.contains('teacher-portal-body')) {
        initializeApp();
        fetchTeacherData(); 
    }
});

// Loading Screen Animation
function initializeApp() { 
    gsap.to(splashScreen, {
        opacity: 0,
        duration: 0.5,
        delay: 0.5,
        onComplete: () => {
            splashScreen.style.display = "none";
            // NOTE: The element animations are handled in the inline script block of portal_teacher.html
        }
    });
}

// Fetch and Populate Profile Data
function fetchTeacherData() {
    setTimeout(() => {
        document.getElementById('profileName').textContent = TEACHER_DATA.name;
        document.getElementById('profileID').textContent = TEACHER_DATA.id; // Teacher No
        document.getElementById('profileSubject').textContent = TEACHER_DATA.subject;
        document.getElementById('profileImg').src = TEACHER_DATA.profilePic;
        document.getElementById('profileImgLarge').src = TEACHER_DATA.profilePic;
        
        // Populate Modal Fields for editing
        document.getElementById('editName').value = TEACHER_DATA.name;
        document.getElementById('editEmail').value = TEACHER_DATA.email;
        document.getElementById('editPhone').value = TEACHER_DATA.phone; 

        showToast("Welcome, " + TEACHER_DATA.name.split(' ')[0] + "!", 'success');
    }, 500);
}