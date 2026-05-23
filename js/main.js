/* ============================================================
   Akash Pai Portfolio — Interaction Logic
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // --- Scroll Animations ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Only observe elements that want the animate-up effect, not case studies because they are sticky now
  document.querySelectorAll('.hero-text, .chatbot-container').forEach(el => observer.observe(el));

  // --- Chatbot Focus Mode Logic ---
  const chatBubble = document.getElementById('chatBubble');
  const chatText = document.getElementById('chatText');
  const chatInput = document.getElementById('chatInput');
  const chatPills = document.querySelectorAll('.hero-pills .pill-btn[data-chat]');
  const defaultPill = document.getElementById('btnWork');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const focusOverlay = document.getElementById('focusOverlay');
  const typingIndicator = document.getElementById('typingIndicator');

  function enterFocusMode() {
    document.body.classList.add('focus-mode');
  }

  function exitFocusMode() {
    document.body.classList.remove('focus-mode');
    chatBubble.classList.remove('visible');
    chatPills.forEach(p => p.classList.remove('active'));
    if (defaultPill) defaultPill.classList.add('active');
  }

  function showChat(text, btn) {
    enterFocusMode();
    
    // Manage active states
    if (defaultPill) defaultPill.classList.remove('active');
    chatPills.forEach(p => p.classList.remove('active'));
    if (btn) btn.classList.add('active');

    // Show bubble with typing indicator
    chatText.style.display = 'none';
    typingIndicator.style.display = 'flex';
    chatBubble.classList.add('visible');

    // Simulate network delay
    setTimeout(() => {
      typingIndicator.style.display = 'none';
      chatText.textContent = text;
      chatText.style.display = 'block';
      if(chatInput) chatInput.value = "";
    }, 1500); // 1.5s typing animation
  }

  // Bind close buttons
  if (chatCloseBtn) chatCloseBtn.addEventListener('click', exitFocusMode);
  if (focusOverlay) focusOverlay.addEventListener('click', exitFocusMode);

  chatPills.forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.getAttribute('data-chat');
      if (msg) showChat(msg, btn);
    });
  });

  if (chatInput) {
    // Also enter focus mode when clicking the input
    chatInput.addEventListener('focus', enterFocusMode);
    
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && chatInput.value.trim() !== '') {
        const query = chatInput.value.trim().toLowerCase();
        let response = "I'm not quite sure! I usually stick to design, 3D, and exploring new tools. Want to chat about a specific project?";
        if (query.includes('process') || query.includes('ship')) {
          response = "I follow a holistic process: research, rapid prototyping in Framer, and refining UI. I test early and ship fast to learn from real usage.";
        } else if (query.includes('tool')) {
          response = "Figma, Framer, and Spline for 3D. I love exploring new tools that bridge the gap between design and engineering.";
        } else if (query.includes('availability') || query.includes('work')) {
          response = "Currently based in Bangalore, India, and open to full-time remote or hybrid opportunities!";
        }
        showChat(response, null);
      }
    });
  }

  // --- Floating Nav Logic ---
  const floatingNavWrapper = document.getElementById('floatingNavWrapper');
  const floatingTooltip = document.getElementById('floatingTooltip');
  const navBtns = document.querySelectorAll('.f-nav-btn');

  navBtns.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const tooltipText = btn.getAttribute('data-tooltip');
      if (tooltipText) {
        floatingTooltip.textContent = tooltipText;
        floatingNavWrapper.classList.add('show-tooltip');
      }
    });
    btn.addEventListener('mouseleave', () => {
      floatingNavWrapper.classList.remove('show-tooltip');
    });
    btn.addEventListener('click', (e) => {
      if(btn.getAttribute('target') === '_blank') return;
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if(this.getAttribute('href') === '#') return;
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        exitFocusMode(); // exit focus mode if clicking nav
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Live Clock ---
  const clockEl = document.getElementById('clockTime');
  if (clockEl) {
    setInterval(() => {
      const now = new Date();
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      clockEl.innerHTML = `${hours.toString().padStart(2, '0')}:${minutes}:${seconds} <span style="font-size:14px">${ampm}</span>`;
    }, 1000);
  }
});
