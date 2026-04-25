// Functionality to show a dynamic surprise message
document.addEventListener('DOMContentLoaded', () => {
    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseText = document.getElementById('surprise-text');

    const messages = [
        "Welcome to the World of Anas! 🚀",
        "Anas is Class 2nd Grade Superboy! 🌟",
        "Peshawar: Home of Champions! 🏠",
        "Keep studying hard in Agricultural School! 📚"
    ];

    surpriseBtn.addEventListener('click', () => {
        // Random message choose karen
        const randomIndex = Math.floor(Math.random() * messages.length);
        const selectedMessage = messages[randomIndex];

        // Text show aur update karen
        surpriseText.textContent = selectedMessage;
        surpriseText.classList.remove('hidden');

        // Optional: Alag alert
        // alert(`Hello from Peshawar, Anas! Here's a tip: ${selectedMessage}`);
    });
});