const cursor = document.getElementById('cursor');
const morphBox = document.getElementById('morph-box');

// Smooth cursor glow
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Subtle box tilt
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    morphBox.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

function switchState(target) {
    const login = document.getElementById('login-content');
    const signup = document.getElementById('signup-content');

    // Intensify morphing during transition
    morphBox.style.transform = "scale(0.8) rotate(180deg)";
    morphBox.style.opacity = "0";

    setTimeout(() => {
        if (target === 'signup') {
            login.classList.remove('active');
            signup.classList.add('active');
        } else {
            signup.classList.remove('active');
            login.classList.add('active');
        }
        morphBox.style.transform = "scale(1) rotate(0deg)";
        morphBox.style.opacity = "1";
    }, 600);
}

function processAuth() {
    const btn = event.target;
    btn.innerText = "LINKING...";
    setTimeout(() => {
        btn.innerText = "COMPLETE";
        document.body.style.filter = "invert(1)"; // Unique "flash" effect
        setTimeout(() => document.body.style.filter = "invert(0)", 200);
    }, 2000);
}