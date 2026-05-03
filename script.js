// 1. SCROLL PROGRESS BAR
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progressBar").style.width = scrolled + "%";
};

// 2. SCROLL ANIMATIONS
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
});

// 3. SONAR EFFECT
document.getElementById('sonarBtn').addEventListener('click', function() {
    const ripple = document.getElementById('sonarRipple');
    
    // Visual Animation
    ripple.classList.remove('active');
    void ripple.offsetWidth; 
    ripple.classList.add('active');

    // Sonar Sound
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); 
    oscillator.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 1);
    
    gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 1);
});

// 4. DEPTH SIMULATOR WIDGET 
document.getElementById('diveBtn').addEventListener('click', function() {
    const depth = parseInt(document.getElementById('depthInput').value);
    const resultText = document.getElementById('creatureText');
    const resultIcon = document.getElementById('creatureImage');
    const resultDisplay = document.getElementById('diveResult');
    
    resultDisplay.style.opacity = 0;

    setTimeout(() => {
        let creatureHTML = "";
        let iconHTML = "";

        if (isNaN(depth) || depth < 0) {
            iconHTML = "⚠️";
            creatureHTML = `<span style="color: #ff4d4d;">Please enter a valid number (0 to 11000 meters).</span>`;
        } 
        else if (depth <= 200) {
            iconHTML = "🐢";
            creatureHTML = `At ${depth}m you are in the <strong>Sunlight Zone</strong>.<br> Sunlight still shines. You can swim with Sea Turtles and Dolphins.`;
        } 
        else if (depth <= 1000) {
            iconHTML = "🦑";
            creatureHTML = `At ${depth}m you've reached the <strong>Twilight Zone</strong>.<br> Here lives the <em>Giant Squid</em> and the last traces of light disappear.`;
        } 
        else if (depth <= 4000) {
            iconHTML = "🐟";
            creatureHTML = `At ${depth}m you've dived into the <strong>Midnight Zone</strong>.<br> Watch out for the <em>Anglerfish</em> and its bioluminescent lure!`;
        } 
        else if (depth <= 6000) {
            iconHTML = "🐡";
            creatureHTML = `At ${depth}m you've entered the <strong>Abyssal Zone</strong>.<br> The pressure is lethal. Down here floats the strange and gelatinous <em>Blobfish</em>.`;
        } 
        else if (depth <= 11000) {
            iconHTML = "🦠";
            creatureHTML = `At ${depth}m you are in an <strong>Ocean Trench</strong>!<br> Perpetual darkness. Only bizarre amphipods and extremophile bacteria survive.`;
        } 
        else {
            iconHTML = "🌋";
            creatureHTML = `At ${depth}m you've passed the Mariana Trench!<br> You just reached the Earth's mantle.`;
        }

        resultIcon.innerHTML = iconHTML;
        resultText.innerHTML = creatureHTML;
        
        resultDisplay.style.transition = "opacity 0.5s ease-in";
        resultDisplay.style.opacity = 1;
        
    }, 300);
});