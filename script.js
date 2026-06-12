/* ==========================================================================
   INTERACTIVE LOGIC (SITE DE DIA DOS NAMORADOS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- CONFIGURATION ---
  // Defina a data do início de namoro aqui (Ano, Mês [0-11], Dia, Hora, Minuto)
  // Mês é base zero: Janeiro é 0, Fevereiro é 1, ..., Junho é 5, Dezembro é 11.
  const ANNIVERSARY_DATE = new Date(2024, 5, 30, 20, 0, 0); // Ex: 30 de Junho de 2024 às 20:00
  
  // Lista de Bilhetes de Amor (Pote de Mensagens)
  const LOVE_NOTES = [
    { text: "Seu sorriso é o meu lugar favorito no mundo.", author: "Com amor" },
    { text: "Eu amo como você me apoia em tudo e me faz querer ser alguém melhor.", author: "Com todo carinho" },
    { text: "Cada pequeno momento ao seu lado é uma memória preciosa que guardo com muito amor.", author: "Para sempre seu" },
    { text: "Amo o seu abraço, ele tem o poder de acalmar qualquer tempestade dentro de mim.", author: "Meu porto seguro" },
    { text: "Você é a minha pessoa favorita, a minha melhor amiga e o amor da minha vida.", author: "Sua metade" },
    { text: "Adoro o jeito como você ri das minhas piadas bobas, mesmo quando não têm graça nenhuma.", author: "Seu eterno bobo" },
    { text: "Nosso amor é a minha história favorita de contar e de viver todos os dias.", author: "Da nossa história" },
    { text: "Obrigado por ser exatamente quem você é: incrível, linda, inteligente e imensamente carinhosa.", author: "Grato por você" },
    { text: "Mesmo nos dias mais simples, a vida é infinitamente melhor porque tenho você ao meu lado.", author: "Meu amor" },
    { text: "Eu me apaixono por você todos os dias de novo, como se fosse a primeira vez.", author: "Eternamente apaixonado" }
  ];

  // --- FLOATING HEARTS CANVAS ---
  const canvas = document.getElementById('heartCanvas');
  const ctx = canvas.getContext('2d');
  
  let hearts = [];
  const maxHearts = 45;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Heart {
    constructor(x, y, size, speed, opacity, angle, wiggleSpeed, wiggleRange) {
      this.x = x || Math.random() * canvas.width;
      this.y = y || canvas.height + Math.random() * 100 + 20;
      this.size = size || Math.random() * 12 + 6;
      this.speed = speed || Math.random() * 1.2 + 0.6;
      this.opacity = opacity || Math.random() * 0.4 + 0.2;
      this.angle = angle || Math.random() * Math.PI * 2;
      this.wiggleSpeed = wiggleSpeed || Math.random() * 0.02 + 0.01;
      this.wiggleRange = wiggleRange || Math.random() * 15 + 5;
      this.baseX = this.x;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.beginPath();
      
      // Drawing a heart shape using cubic bezier curves
      const size = this.size;
      ctx.moveTo(0, -size / 4);
      ctx.bezierCurveTo(size / 2, -size, size, -size / 3, 0, size);
      ctx.bezierCurveTo(-size, -size / 3, -size / 2, -size, 0, -size / 4);
      
      // Romantic pink/red glow gradient
      const gradient = ctx.createRadialGradient(0, 0, 1, 0, 0, size);
      gradient.addColorStop(0, '#ff4d6d');
      gradient.addColorStop(1, '#c9184a');
      
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.y -= this.speed;
      this.angle += this.wiggleSpeed;
      this.x = this.baseX + Math.sin(this.angle) * this.wiggleRange;

      // If heart goes off screen, reset to bottom
      if (this.y < -30) {
        this.y = canvas.height + 30;
        this.x = Math.random() * canvas.width;
        this.baseX = this.x;
        this.speed = Math.random() * 1.2 + 0.6;
        this.opacity = Math.random() * 0.4 + 0.2;
      }
    }
  }

  // Initialize hearts
  for (let i = 0; i < maxHearts; i++) {
    hearts.push(new Heart(
      Math.random() * canvas.width,
      Math.random() * canvas.height
    ));
  }

  // Draw loop
  function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(heart => {
      heart.update();
      heart.draw();
    });
    
    requestAnimationFrame(animateHearts);
  }
  animateHearts();

  // Spawns a heart on click/touch
  window.addEventListener('click', (e) => {
    // Only spawn if not clicking interactive buttons
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && !e.target.closest('.jar') && !e.target.closest('.polaroid')) {
      for (let i = 0; i < 3; i++) {
        hearts.push(new Heart(
          e.clientX + (Math.random() * 40 - 20),
          e.clientY + (Math.random() * 40 - 20),
          Math.random() * 15 + 8,
          Math.random() * 2 + 1,
          0.8,
          Math.random() * Math.PI,
          Math.random() * 0.05 + 0.02,
          Math.random() * 20 + 10
        ));
        
        // Remove excess hearts
        if (hearts.length > 80) {
          hearts.shift();
        }
      }
    }
  });


  // --- COUNTDOWN / COUNT-UP CLOCK ---
  function updateTimeElapsed() {
    const now = new Date();
    const diff = now - ANNIVERSARY_DATE;

    // Convert total ms to days, hours, mins, secs
    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;

    // Set numbers in UI
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  // Update clock every second
  updateTimeElapsed();
  setInterval(updateTimeElapsed, 1000);


  // --- INTERACTIVE JAR OF LOVE NOTES ---
  const jarEl = document.getElementById('loveJar');
  const noteDisplay = document.querySelector('.note-display');
  const noteTextEl = document.getElementById('noteText');
  const noteAuthorEl = document.getElementById('noteAuthor');
  let currentNoteIndex = -1;

  function getRandomNote() {
    let newIndex;
    // Evita repetir o mesmo bilhete duas vezes seguidas
    do {
      newIndex = Math.floor(Math.random() * LOVE_NOTES.length);
    } while (newIndex === currentNoteIndex && LOVE_NOTES.length > 1);

    currentNoteIndex = newIndex;
    return LOVE_NOTES[newIndex];
  }

  function showNote() {
    // Fade out effect
    noteDisplay.style.opacity = 0;
    noteDisplay.style.transform = 'translateY(10px) scale(0.98)';
    
    setTimeout(() => {
      const note = getRandomNote();
      noteTextEl.textContent = note.text;
      noteAuthorEl.textContent = note.author;
      
      // Fade in effect
      noteDisplay.style.opacity = 1;
      noteDisplay.style.transform = 'translateY(0) scale(1)';
    }, 300);

    // Dynamic jar scale animation on click
    jarEl.style.transform = 'scale(0.95)';
    setTimeout(() => {
      jarEl.style.transform = 'scale(1)';
    }, 150);
  }

  jarEl.addEventListener('click', showNote);


  // --- MUSIC PLAYER ---
  const btnPlay = document.getElementById('btnPlay');
  const vinylContainer = document.querySelector('.vinyl-container');
  const vinyl = document.querySelector('.vinyl');

  function activateMusicVisual() {
    vinylContainer.classList.add('playing');
    vinyl.classList.add('playing');
  }

  btnPlay.addEventListener('click', () => {
    activateMusicVisual();
  });

  // --- PROPOSAL: ESCAPING NO BUTTON ---
  const btnNo = document.getElementById('btnNo');
  const btnYes = document.getElementById('btnYes');
  const proposalBox = document.querySelector('.proposal-box');

  function moveNoButton() {
    // Get proposal box bounding rect to contain the button inside it safely
    const containerRect = proposalBox.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    // Calculate maximum relative positions
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 120; // reserve space for title/header
    
    // Generate random positions
    let randomX = Math.random() * maxX + 20;
    let randomY = Math.random() * maxY + 80;

    // Apply absolute positioning inside the proposal container
    btnNo.style.position = 'absolute';
    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
  }

  // Escape on hover (desktop)
  btnNo.addEventListener('mouseenter', moveNoButton);
  
  // Escape on touch/click (mobile)
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
  });

  // Prevent default click behavior on "No"
  btnNo.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
  });


  // --- PROPOSAL SUCCESS OVERLAY ---
  const successOverlay = document.getElementById('successOverlay');
  const btnCloseSuccess = document.getElementById('btnCloseSuccess');

  btnYes.addEventListener('click', () => {
    // Show overlay
    successOverlay.classList.add('show');
    
    // Start continuous confetti hearts explosion
    spawnCelebrationConfetti();
    
    activateMusicVisual();
  });

  btnCloseSuccess.addEventListener('click', () => {
    successOverlay.classList.remove('show');
  });

  // Confetti hearts generator
  function spawnCelebrationConfetti() {
    const colors = ['#e63956', '#ff4d6a', '#c49b66', '#ff8597', '#ffb3c1'];
    
    const interval = setInterval(() => {
      if (!successOverlay.classList.contains('show')) {
        clearInterval(interval);
        return;
      }
      
      const confetti = document.createElement('div');
      confetti.classList.add('confetti-heart');
      
      // Random properties
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const randomLeft = Math.random() * 100; // in vw
      const randomScale = Math.random() * 0.8 + 0.6;
      const duration = Math.random() * 2 + 2; // 2 to 4s
      
      confetti.style.left = `${randomLeft}vw`;
      confetti.style.background = randomColor;
      confetti.style.transform = `rotate(-45deg) scale(${randomScale})`;
      confetti.style.animationDuration = `${duration}s`;
      
      document.body.appendChild(confetti);
      
      // Clean up DOM after animation completes
      setTimeout(() => {
        confetti.remove();
      }, duration * 1000);
      
    }, 150); // spawn every 150ms
  }


  // --- SCROLL ANIMATIONS (FADE IN TIMELINE ITEMS) ---
  const scrollItems = document.querySelectorAll('.timeline-item');

  function checkScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    scrollItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;

      if (itemTop < triggerBottom) {
        item.classList.add('visible');
      } else {
        item.classList.remove('visible'); // Optional: removes class if scrolling back up
      }
    });
  }

  window.addEventListener('scroll', checkScroll);
  // Initial check
  checkScroll();
});
