// js/auth.js
import { supabase } from './supabase.js';

// Get all the HTML elements we need
const loginContainer = document.getElementById('login-container');
const logoutContainer = document.getElementById('logout-container');
const loginButton = document.getElementById('login-button');
const signupButton = document.getElementById('signup-button');
const logoutButton = document.getElementById('logout-button');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const messageDisplay = document.getElementById('message-display');

// --- EVENT LISTENERS ---
loginButton.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;
    
    const { error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });
    
    if (error) {
        messageDisplay.textContent = 'Error: ' + error.message;
    } else {
        // If login is successful, redirect to the homepage
        window.location.href = 'index.html';
    }
});

signupButton.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;
    
    const { error } = await supabase.auth.signUp({
        email: email,
        password: password,
    });
    
    if (error) {
        messageDisplay.textContent = 'Error: ' + error.message;
    } else {
        messageDisplay.textContent = 'Success! Check your email for a confirmation link.';
    }
});

logoutButton.addEventListener('click', async () => {
    await supabase.auth.signOut();
    updateUI(); // Update the UI immediately after logout
});

// --- UI MANAGEMENT ---
// This function checks the user's session and updates the page
async function updateUI() {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
        // If user is logged in
        loginContainer.style.display = 'none';
        logoutContainer.style.display = 'block';
    } else {
        // If user is not logged in
        loginContainer.style.display = 'block';
        logoutContainer.style.display = 'none';
    }
}

// Check the user's session every time the page loads
updateUI();