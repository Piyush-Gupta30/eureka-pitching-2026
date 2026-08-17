/* ==========================================================================
   EUREKA! PITCHING 2026 - DARK MOTION APPLICATION LOGIC & FASTAPI CONNECTOR
   E-Cell VBVP x E-Cell IIT Bombay
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Motion Canvas Particles Engine
  initMotionCanvas();

  // 2. Registration Countdown Timer (Aug 22 Deadline)
  initCountdownTimer();

  // 3. Dynamic Motion Timeline Scroll Listener
  initMotionTimeline();

  // 4. Dedicated 2-Step Registration Screen Wizard
  initRegistrationWizard();

  // 5. NEC Copy Helpers
  initNecCopyHelpers();

  // 6. Dynamic Campus Form Builder & FastAPI Connector (1 to 4 Members)
  initCampusRegistrationForm();

  // 7. Mobile Navigation Toggle & Scroll Reveals
  initNavigationAndReveals();
});

/* ==========================================================================
   1. HTML5 MOTION CANVAS ENGINE (60 FPS PARTICLE SYSTEM)
   ========================================================================== */
function initMotionCanvas() {
  const canvas = document.getElementById('motionCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 130 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.5 ? 'rgba(56, 189, 248, ' : 'rgba(168, 85, 247, ';
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          let force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 3;
          this.y -= (dy / dist) * force * 3;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color + '0.8)';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((width * height) / 13000), 80);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          let alpha = (1 - dist / 120) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
}

/* ==========================================================================
   2. COUNTDOWN TIMER (August 22 Deadline)
   ========================================================================== */
function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  if (!daysEl) return;

  const deadline = new Date('August 22, 2026 23:59:59').getTime();

  function updateClock() {
    const now = new Date().getTime();
    const distance = deadline - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days < 10 ? '0' + days : days;
    hoursEl.textContent = hours < 10 ? '0' + hours : hours;
    minsEl.textContent = minutes < 10 ? '0' + minutes : minutes;
    secsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ==========================================================================
   3. DYNAMIC MOTION TIMELINE SCROLL LISTENER
   ========================================================================== */
function initMotionTimeline() {
  const beamProgress = document.getElementById('timelineBeamProgress');
  const timelineSection = document.getElementById('timeline');

  if (!beamProgress || !timelineSection) return;

  window.addEventListener('scroll', () => {
    const rect = timelineSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
      const totalHeight = rect.height;
      const visible = windowHeight - rect.top;
      let percentage = (visible / (totalHeight + windowHeight / 2)) * 100;
      percentage = Math.max(10, Math.min(100, percentage));
      beamProgress.style.height = `${percentage}%`;
    }
  });
}

/* ==========================================================================
   4. DEDICATED 2-STEP REGISTRATION WIZARD (CLEAN SEPARATE SCREENS)
   ========================================================================== */
function initRegistrationWizard() {
  const stepBtn1 = document.getElementById('stepBtn1');
  const stepBtn2 = document.getElementById('stepBtn2');
  const screenStep1 = document.getElementById('screenStep1');
  const screenStep2 = document.getElementById('screenStep2');

  const goToStep2Btn = document.getElementById('goToStep2Btn');
  const backToStep1Btn = document.getElementById('backToStep1Btn');

  if (!stepBtn1 || !stepBtn2) return;

  function showStep(stepNumber) {
    if (stepNumber === 1) {
      stepBtn1.classList.add('active');
      stepBtn2.classList.remove('active');
      screenStep1.classList.add('active');
      screenStep2.classList.remove('active');
    } else {
      stepBtn2.classList.add('active');
      stepBtn1.classList.remove('active');
      screenStep2.classList.add('active');
      screenStep1.classList.remove('active');
    }
  }

  stepBtn1.addEventListener('click', () => showStep(1));
  stepBtn2.addEventListener('click', () => showStep(2));

  if (goToStep2Btn) goToStep2Btn.addEventListener('click', () => showStep(2));
  if (backToStep1Btn) backToStep1Btn.addEventListener('click', () => showStep(1));
}

/* ==========================================================================
   5. NEC REFERRAL CODE COPY HELPERS
   ========================================================================== */
function initNecCopyHelpers() {
  const topCopyBtn = document.getElementById('topCopyNecBtn');
  const mainCopyBtn = document.getElementById('copyNecBtnMain');
  const codeText = 'NEC2683821';

  function copyCode(btnEl) {
    navigator.clipboard.writeText(codeText).then(() => {
      const origText = btnEl.innerHTML;
      btnEl.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
      setTimeout(() => {
        btnEl.innerHTML = origText;
      }, 2000);
    }).catch(err => {
      console.error('Copy failed:', err);
    });
  }

  if (topCopyBtn) topCopyBtn.addEventListener('click', () => copyCode(topCopyBtn));
  if (mainCopyBtn) mainCopyBtn.addEventListener('click', () => copyCode(mainCopyBtn));
}

/* ==========================================================================
   6. DYNAMIC CAMPUS FORM BUILDER & FASTAPI CONNECTOR (1 TO 4 MEMBERS)
   ========================================================================== */
function initCampusRegistrationForm() {
  const form = document.getElementById('campusRegisterForm');
  const addMemberBtn = document.getElementById('addMemberBtn');
  const container = document.getElementById('additionalMembersContainer');
  const counterBadge = document.getElementById('memberCounterBadge');
  const limitHint = document.getElementById('memberLimitHint');

  // Modal elements
  const modal = document.getElementById('passModal');
  const modalCloseX = document.getElementById('modalCloseX');
  const closePassModalBtn = document.getElementById('closePassModalBtn');
  const printPassBtn = document.getElementById('printPassBtn');

  if (!form) return;

  let currentMemberCount = 1; // Team Leader is Member 1

  function updateMemberCounterUI() {
    counterBadge.textContent = `Members: ${currentMemberCount} / 4`;
    if (currentMemberCount >= 4) {
      addMemberBtn.disabled = true;
      limitHint.textContent = 'Maximum 4 members reached.';
    } else {
      addMemberBtn.disabled = false;
      limitHint.textContent = `You can add up to ${4 - currentMemberCount} more member(s).`;
    }
  }

  function createMemberCard(memberNum) {
    const card = document.createElement('div');
    card.className = 'dynamic-member-card';
    card.dataset.memberIndex = memberNum;

    card.innerHTML = `
      <div class="member-card-header">
        <span><i class="fa-solid fa-user-plus text-cyan"></i> Team Member ${memberNum} Details</span>
        <button type="button" class="remove-member-btn"><i class="fa-solid fa-trash"></i> Remove</button>
      </div>

      <div class="form-row-2">
        <div class="form-group">
          <label for="memName_${memberNum}">Full Name <span class="req">*</span></label>
          <input type="text" id="memName_${memberNum}" name="memName_${memberNum}" class="dark-input" placeholder="Member ${memberNum} Name" required />
          <span class="error-msg">Please enter name.</span>
        </div>

        <div class="form-group">
          <label for="memEmail_${memberNum}">Email Address <span class="req">*</span></label>
          <input type="email" id="memEmail_${memberNum}" name="memEmail_${memberNum}" class="dark-input" placeholder="member${memberNum}@example.com" required />
          <span class="error-msg">Please enter valid email.</span>
        </div>
      </div>

      <div class="form-row-2">
        <div class="form-group">
          <label for="memPhone_${memberNum}">Phone Number <span class="req">*</span></label>
          <input type="tel" id="memPhone_${memberNum}" name="memPhone_${memberNum}" class="dark-input" placeholder="+91 98765 0000${memberNum}" required />
          <span class="error-msg">Please enter contact number.</span>
        </div>

        <div class="form-group">
          <label for="memEducation_${memberNum}">Education / Course / Year <span class="req">*</span></label>
          <input type="text" id="memEducation_${memberNum}" name="memEducation_${memberNum}" class="dark-input" placeholder="e.g. Diploma CS" required />
          <span class="error-msg">Please enter education.</span>
        </div>
      </div>

      <div class="form-group full-width">
        <label for="memCollege_${memberNum}">College Name <span class="req">*</span></label>
        <input type="text" id="memCollege_${memberNum}" name="memCollege_${memberNum}" class="dark-input" placeholder="e.g. Vidyavardhini Bhausaheb Vartak Polytechnic" required />
        <span class="error-msg">Please enter college name.</span>
      </div>
    `;

    const removeBtn = card.querySelector('.remove-member-btn');
    removeBtn.addEventListener('click', () => {
      card.remove();
      currentMemberCount--;
      reindexMemberCards();
      updateMemberCounterUI();
    });

    return card;
  }

  function reindexMemberCards() {
    const cards = container.querySelectorAll('.dynamic-member-card');
    cards.forEach((card, idx) => {
      const newNum = idx + 2;
      card.dataset.memberIndex = newNum;
      const headerSpan = card.querySelector('.member-card-header span');
      if (headerSpan) headerSpan.innerHTML = `<i class="fa-solid fa-user-plus text-cyan"></i> Team Member ${newNum} Details`;
    });
  }

  addMemberBtn.addEventListener('click', () => {
    if (currentMemberCount < 4) {
      currentMemberCount++;
      const card = createMemberCard(currentMemberCount);
      container.appendChild(card);
      updateMemberCounterUI();
    }
  });

  // Form Submission & FastAPI Async Integration
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    form.querySelectorAll('.dark-input').forEach(input => input.classList.remove('invalid'));
    form.querySelectorAll('.error-msg').forEach(err => err.classList.remove('visible'));

    const eurekaIdInput = document.getElementById('eurekaTeamId');
    const teamNameInput = document.getElementById('teamName');
    const pitchInput = document.getElementById('elevatorPitch');

    if (!eurekaIdInput.value.trim()) { showError(eurekaIdInput, 'err-eurekaTeamId'); isValid = false; }
    if (!teamNameInput.value.trim()) { showError(teamNameInput, 'err-teamName'); isValid = false; }
    if (!pitchInput.value.trim()) { showError(pitchInput, 'err-elevatorPitch'); isValid = false; }

    const leaderName = document.getElementById('leaderName');
    const leaderEmail = document.getElementById('leaderEmail');
    const leaderPhone = document.getElementById('leaderPhone');
    const leaderEducation = document.getElementById('leaderEducation');
    const leaderCollege = document.getElementById('leaderCollege');

    if (!leaderName.value.trim()) { showError(leaderName, 'err-leaderName'); isValid = false; }
    if (!validateEmail(leaderEmail.value)) { showError(leaderEmail, 'err-leaderEmail'); isValid = false; }
    if (!leaderPhone.value.trim()) { showError(leaderPhone, 'err-leaderPhone'); isValid = false; }
    if (!leaderEducation.value.trim()) { showError(leaderEducation, 'err-leaderEducation'); isValid = false; }
    if (!leaderCollege.value.trim()) { showError(leaderCollege, 'err-leaderCollege'); isValid = false; }

    const additionalMembers = getAdditionalMemberObjects();
    const memberCards = container.querySelectorAll('.dynamic-member-card');
    memberCards.forEach(card => {
      const inputs = card.querySelectorAll('.dark-input');
      inputs.forEach(input => {
        if (!input.value.trim() || (input.type === 'email' && !validateEmail(input.value))) {
          input.classList.add('invalid');
          const errSpan = input.nextElementSibling;
          if (errSpan && errSpan.classList.contains('error-msg')) {
            errSpan.classList.add('visible');
          }
          isValid = false;
        }
      });
    });

    if (isValid) {
      const payload = {
        eureka_team_id: eurekaIdInput.value.trim(),
        team_name: teamNameInput.value.trim(),
        elevator_pitch: pitchInput.value.trim(),
        leader_name: leaderName.value.trim(),
        leader_email: leaderEmail.value.trim(),
        leader_phone: leaderPhone.value.trim(),
        leader_education: leaderEducation.value.trim(),
        leader_college: leaderCollege.value.trim(),
        additional_members: additionalMembers
      };

      try {
        // Submit payload to FastAPI backend
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const resData = await response.json();
          document.getElementById('passEurekaId').textContent = resData.eureka_team_id;
          document.getElementById('passTeamName').textContent = payload.team_name;
          document.getElementById('passMemberCount').textContent = `${1 + additionalMembers.length} Member(s)`;
          document.getElementById('passLeaderName').textContent = `${payload.leader_name} (${payload.leader_college})`;
          
          const membersListEl = document.getElementById('passMembersList');
          if (additionalMembers.length > 0) {
            membersListEl.textContent = additionalMembers.map(m => m.name).join(', ');
          } else {
            membersListEl.textContent = 'Solo Founder Registration';
          }

          modal.classList.add('active');
        } else {
          const errData = await response.json();
          alert(errData.detail || "Registration failed. Please check Team ID.");
        }
      } catch (err) {
        console.warn("Backend API unavailable. Falling back to client-side modal verification:", err);
        // Fallback to client-side popup if running static frontend
        document.getElementById('passEurekaId').textContent = payload.eureka_team_id;
        document.getElementById('passTeamName').textContent = payload.team_name;
        document.getElementById('passMemberCount').textContent = `${1 + additionalMembers.length} Member(s)`;
        document.getElementById('passLeaderName').textContent = `${payload.leader_name} (${payload.leader_college})`;
        
        const membersListEl = document.getElementById('passMembersList');
        if (additionalMembers.length > 0) {
          membersListEl.textContent = additionalMembers.map(m => m.name).join(', ');
        } else {
          membersListEl.textContent = 'Solo Founder Registration';
        }

        modal.classList.add('active');
      }
    } else {
      const firstInvalid = form.querySelector('.dark-input.invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  function showError(inputEl, errorId) {
    inputEl.classList.add('invalid');
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.classList.add('visible');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function getAdditionalMemberObjects() {
    const members = [];
    const memberCards = container.querySelectorAll('.dynamic-member-card');
    memberCards.forEach((card, idx) => {
      const memberNum = idx + 2;
      const nameInput = card.querySelector(`#memName_${memberNum}`);
      const emailInput = card.querySelector(`#memEmail_${memberNum}`);
      const phoneInput = card.querySelector(`#memPhone_${memberNum}`);
      const eduInput = card.querySelector(`#memEducation_${memberNum}`);
      const collegeInput = card.querySelector(`#memCollege_${memberNum}`);

      if (nameInput && nameInput.value.trim()) {
        members.push({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          phone: phoneInput.value.trim(),
          education: eduInput.value.trim(),
          college: collegeInput.value.trim()
        });
      }
    });
    return members;
  }

  [modalCloseX, closePassModalBtn].forEach(btn => {
    if (btn) btn.addEventListener('click', () => modal.classList.remove('active'));
  });

  if (printPassBtn) {
    printPassBtn.addEventListener('click', () => window.print());
  }
}

/* ==========================================================================
   7. NAVIGATION & SCROLL REVEALS
   ========================================================================== */
function initNavigationAndReveals() {
  const toggle = document.getElementById('mobileNavToggle');
  const nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('active'));
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('active'));
    });
  }

  const revealElements = document.querySelectorAll('[data-reveal]');
  const observerOptions = { threshold: 0.15 };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}
