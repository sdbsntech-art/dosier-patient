document.addEventListener('DOMContentLoaded', function() {
    // Initialize event listeners
    initEventListeners();
});

function initEventListeners() {
    // Navigation links
    document.getElementById('showLogin').addEventListener('click', showLoginPage);
    document.getElementById('showRegister').addEventListener('click', showRegisterPage);
    document.getElementById('logoutBtn').addEventListener('click', logoutUser);
    
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegistration);
    document.getElementById('addDocumentForm').addEventListener('submit', handleAddDocument);
    document.getElementById('addMaladieForm').addEventListener('submit', handleAddMaladie);
}

function showLoginPage() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('registerPage').classList.remove('active');
}

function showRegisterPage() {
    document.getElementById('registerPage').classList.add('active');
    document.getElementById('loginPage').classList.remove('active');
}

function logoutUser() {
    // Logic to log out the user
    alert('Déconnexion réussie!');
    // Redirect to login page or reset user session
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Logic for user authentication
    console.log(`Login attempt with Email: ${email} and Password: ${password}`);
    // On success, redirect to dashboard
}

function handleRegistration(event) {
    event.preventDefault();
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const regEmail = document.getElementById('regEmail').value;
    const regPassword = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Logic for user registration
    if (regPassword === confirmPassword) {
        console.log(`Registration attempt for: ${firstName} ${lastName} with Email: ${regEmail}`);
        // On success, redirect to login page or dashboard
    } else {
        alert('Les mots de passe ne correspondent pas.');
    }
}

function handleAddDocument(event) {
    event.preventDefault();
    const docTitle = document.getElementById('docTitle').value;
    const docType = document.getElementById('docType').value;
    const docFile = document.getElementById('docFile').files[0];
    const docNotes = document.getElementById('docNotes').value;

    // Logic to handle document upload
    console.log(`Adding document: ${docTitle}, Type: ${docType}, Notes: ${docNotes}`);
    // Reset form after submission
}

function handleAddMaladie(event) {
    event.preventDefault();
    const maladieNom = document.getElementById('maladieNom').value;
    const maladieDate = document.getElementById('maladieDate').value;
    const maladieSymptomes = document.getElementById('maladieSymptomes').value;
    const maladieTraitement = document.getElementById('maladieTraitement').value;

    // Logic to handle adding a chronic illness
    console.log(`Adding maladie: ${maladieNom}, Date: ${maladieDate}, Symptômes: ${maladieSymptomes}`);
    // Reset form after submission
}

// Additional functions for dynamic content updates can be added here.