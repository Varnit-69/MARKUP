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

const INDIAN_STUDENT_NAMES = [
    "Aarav Sharma", "Siya Patel", "Rohan Singh", "Isha Verma", "Aryan Gupta", 
    "Kavya Reddy", "Vivaan Joshi", "Myra Nair", "Dhruv Kumar", "Ananya Menon",
    "Shaurya Jain", "Diya Shah", "Kabir Yadav", "Tara Mukherjee", "Neil Dubey"
];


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

// Utility: Generate mock student data with Indian names
function getMockStudentList(count = 50) {
    const students = [];
    for (let i = 0; i < count; i++) {
        const index = i % INDIAN_STUDENT_NAMES.length;
        const name = INDIAN_STUDENT_NAMES[index];
        const rollNo = `2400270${(1000 + i).toString().padStart(4, '0')}`;
        students.push({
            name: name,
            id: rollNo,
            email: `${name.toLowerCase().replace(' ', '.').replace(/[^a-z0-9.]/g, '')}${i}@school.edu`,
            lastLogin: `${Math.floor(Math.random() * 10) + 1} hours ago`
        });
    }
    return students;
}
const MOCK_STUDENTS = getMockStudentList(25); // Use 25 for table population

// Initialize Application
document.addEventListener('DOMContentLoaded', () => { 
    if (document.body.classList.contains('teacher-portal-body')) {
        fetchTeacherData(); 
    }
});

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

// Global functions for portal_teacher.html to call
window.populateClassListTable = function() {
    const tableBody = document.getElementById('classListTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';
    
    MOCK_STUDENTS.forEach(student => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td>${student.lastLogin}</td>
        `;
    });
}

window.populateGradingTable = function() {
    const tableBody = document.getElementById('gradingTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';
    
    MOCK_STUDENTS.slice(0, 10).forEach((student, index) => {
        const status = index % 3 === 0 ? 'Missing' : 'Submitted';
        const score = status === 'Submitted' ? (Math.floor(Math.random() * 21) + 75) : 0;

        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${status === 'Submitted' ? `<a href="#" class="text-info">View File</a>` : `<span class="text-danger">Missing</span>`}</td>
            <td><input type="number" value="${score}" min="0" max="100" class="score-input" ${status === 'Missing' ? 'disabled' : ''}></td>
            <td><button class="btn btn-success btn-sm" ${status === 'Missing' ? 'disabled' : ''}><i class="fas fa-save"></i> Save</button></td>
        `;
    });
}