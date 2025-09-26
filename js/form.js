document.addEventListener("DOMContentLoaded", () => {
  // 1. Panel toggle
  const signUpButton = document.getElementById('signUp');
  const signInButton = document.getElementById('signIn');
  const container = document.getElementById('container');

  if (signUpButton && signInButton && container) {
    signUpButton.addEventListener('click', () => container.classList.add("right-panel-active"));
    signInButton.addEventListener('click', () => container.classList.remove("right-panel-active"));
  }

  // 2. Password inputs & toggles
  document.querySelectorAll(".input-group").forEach(group => {
    const passwordInput = group.querySelector('input[type="password"]');
    const checkbox = group.querySelector('input[type="checkbox"]');
    const rulesBox = group.querySelector('.password-rules');
    const rules = {
      length: group.querySelector('.length'),
      uppercase: group.querySelector('.uppercase'),
      lowercase: group.querySelector('.lowercase'),
      number: group.querySelector('.number'),
      symbol: group.querySelector('.symbol')
    };

    if (passwordInput) {
      passwordInput.addEventListener("keydown", e => { if(e.key === " ") e.preventDefault(); });

      if(checkbox){
        checkbox.addEventListener("change", () => {
          passwordInput.type = checkbox.checked ? "text" : "password";
        });
      }

      if(rulesBox){
        passwordInput.addEventListener("input", () => {
          const val = passwordInput.value;
          if(val.length === 0) { rulesBox.classList.remove("show"); return; }
          rulesBox.classList.add("show");

          const conditions = {
            length: val.length >= 10,
            uppercase: /[A-Z]/.test(val),
            lowercase: /[a-z]/.test(val),
            number: /\d/.test(val),
            symbol: /[!@#$%^&*(),.?":{}|<>]/.test(val),
          };

          for(let rule in conditions){
            const p = rules[rule];
            if(!p) continue;
            const icon = p.querySelector("i");
            if(conditions[rule]){
              p.classList.add("valid"); p.classList.remove("invalid");
              if(icon) icon.className = "fa-solid fa-check";
            } else {
              p.classList.add("invalid"); p.classList.remove("valid");
              if(icon) icon.className = "fa-solid fa-xmark";
            }
          }
        });
      }
    }
  });

  // 3. Floating labels
  document.querySelectorAll('.input-group input, .input-group textarea').forEach(input => {
    const toggleLabel = () => input.dataset.filled = input.value.trim() !== "" ? "true" : "false";
    toggleLabel();
    input.addEventListener('input', toggleLabel);
    input.addEventListener('blur', toggleLabel);
  });

  // 4. Password eye toggles
  document.querySelectorAll('.input-group').forEach(group => {
    const passwordInput = group.querySelector('input[type="password"]');
    const toggleIcon = group.querySelector('.p-show i');

    if(passwordInput && toggleIcon){
      toggleIcon.style.cursor = 'pointer';
      toggleIcon.addEventListener('click', () => {
        if(passwordInput.type === 'password'){
          passwordInput.type = 'text';
          toggleIcon.classList.replace('fa-eye-slash', 'fa-eye');
        } else {
          passwordInput.type = 'password';
          toggleIcon.classList.replace('fa-eye', 'fa-eye-slash');
        }
      });
    }
  });

  // 5. Birthday picker
  const picker = flatpickr("#signup-birthday", {
    dateFormat: "d/m/Y",
    onChange: (selectedDates, dateStr, instance) => {
      instance.input.value = dateStr.toUpperCase();
    }
  });

  const calendarIcon = document.getElementById("calendar-icon");
  if(calendarIcon) calendarIcon.addEventListener("click", () => picker.open());

  // 6. Canvas particles
  const canvas = document.getElementById("particles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  const numParticles = 70; 
  const maxDist = 100;     
  const repelRadius = 80;  
  const repelStrength = 3; 
  const baseSpeed = 0.2;   
  let mouse = { x: null, y: null };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener("mouseleave", () => { mouse.x = null; mouse.y = null; });

  function initParticles(){
    particles = [];
    for(let i = 0; i < numParticles; i++){
      const angle = Math.random() * Math.PI * 2;
      const speed = baseSpeed * (0.5 + Math.random());
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1 + Math.random() * 2 
      });
    }
  }
  initParticles();

  function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0,0,0,1)";
    for(let p of particles){
      if(mouse.x !== null && mouse.y !== null){
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < repelRadius && dist > 0){
          let force = (repelStrength / dist) * 0.3;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
      p.x += p.vx;
      p.y += p.vy;
      if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(255, 166, 0, 1)";
    for(let i = 0; i < particles.length; i++){
      for(let j = i + 1; j < particles.length; j++){
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < maxDist){
          ctx.globalAlpha = 1 - dist / maxDist;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
});


document.addEventListener("DOMContentLoaded", () => {
  const leftHeading = document.querySelector(".overlay-left h1");
  const rightHeading = document.querySelector(".overlay-right h1");

  const leftGreetings = [
  "Hello, Friend!",
  "Glad you’re here",
  "Start exploring"
];

const rightGreetings = [
  "Welcome Back!",
  "Great seeing you",
  "Advance ahead"
];


  function typeEffect(element, messages, index = 0, charIndex = 0, forward = true) {
    const current = messages[index];
    if (forward) {
      element.textContent = current.slice(0, charIndex + 1);
      if (charIndex < current.length - 1) {
        setTimeout(() => typeEffect(element, messages, index, charIndex + 1, true), 100);
      } else {
        setTimeout(() => typeEffect(element, messages, index, charIndex, false), 1500); // pause before deleting
      }
    } else {
      element.textContent = current.slice(0, charIndex);
      if (charIndex > 0) {
        setTimeout(() => typeEffect(element, messages, index, charIndex - 1, false), 50);
      } else {
        const nextIndex = (index + 1) % messages.length;
        setTimeout(() => typeEffect(element, messages, nextIndex, 0, true), 500);
      }
    }
  }

  typeEffect(leftHeading, leftGreetings);
  typeEffect(rightHeading, rightGreetings);
});


document.querySelectorAll('input[type="email"]').forEach(input => {
  const icon = input.parentElement.querySelector('i'); // assumes your icon is inside .input-group

  let phoneMode = false; // keeps track if phone icon should persist while focused

  input.addEventListener('input', () => {
    const val = input.value;
    const hasNumbers = /\d/.test(val);
    const hasLetters = /[a-zA-Z]/.test(val);

    if (hasNumbers && !hasLetters) {
      icon.className = 'fas fa-phone';
      phoneMode = true;
    } else if (hasNumbers && hasLetters) {
      icon.className = 'fas fa-envelope';
      phoneMode = false;
    } else if (!hasNumbers && !hasLetters && phoneMode) {
      // erased everything but still focused, keep phone icon
      icon.className = 'fas fa-phone';
    } else {
      icon.className = 'fas fa-envelope';
      phoneMode = false;
    }
  });

  input.addEventListener('blur', () => {
    // revert to envelope if nothing meaningful typed
    if (!/\d/.test(input.value)) {
      icon.className = 'fas fa-envelope';
      phoneMode = false;
    }
  });
});


// Select all input groups
document.querySelectorAll('.input-group').forEach(group => {
  const input = group.querySelector('input, textarea');
  const icon = group.querySelector('i');

  if (!input || !icon) return;

  input.addEventListener('focus', () => {
    icon.style.color = '#2c1d00ff'; // focus color
  });

  input.addEventListener('blur', () => {
    icon.style.color = '#000'; // default color
  });
});
