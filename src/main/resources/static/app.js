const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const themeButton = document.querySelector('.theme-toggle');

const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  const lightMode = theme === 'light';
  themeButton.setAttribute('aria-label', `Switch to ${lightMode ? 'dark' : 'light'} theme`);
  themeButton.title = `Switch to ${lightMode ? 'dark' : 'light'} theme`;
  themeButton.querySelector('[aria-hidden="true"]').textContent = lightMode ? '☾' : '☼';
  themeButton.querySelector('.theme-label').textContent = lightMode ? 'DARK' : 'LIGHT';
  document.querySelector('meta[name="theme-color"]').content = lightMode ? '#f3f6f8' : '#0a0f14';
};

try {
  setTheme(localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark');
} catch {
  setTheme('dark');
}

themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
  try { localStorage.setItem('portfolio-theme', nextTheme); } catch { /* Theme still applies for this visit. */ }
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const setText = (selector, value) => {
  const element = document.querySelector(selector);
  if (element && value) element.textContent = value;
};

setText('[data-profile="name"]', profileConfig.name);
setText('[data-profile="designation"]', profileConfig.designation.toUpperCase());
setText('[data-profile="location-short"]', 'PUNE, INDIA');
setText('[data-profile="current-company"]', profileConfig.experience.find((role) => role.current)?.company);
setText('[data-profile="experience-headline"]', profileConfig.experienceHeadline);
setText('[data-profile="education-degree"]', profileConfig.education.degree);
setText('[data-profile="education-institute"]', profileConfig.education.institute);
setText('[data-profile="education-duration"]', profileConfig.education.duration);
setText('[data-profile="education-cgpa"]', profileConfig.education.cgpa);
document.title = `${profileConfig.name} — ${profileConfig.designation}`;
document.querySelector('meta[name="description"]').content =
  `${profileConfig.name} is a ${profileConfig.designation} in ${profileConfig.location}, with experience in Java, Spring Boot, microservices, and cloud technologies.`;
document.querySelector('meta[property="og:title"]').content = document.title;
document.querySelector('meta[property="og:description"]').content =
  `Experience, selected work, and technical skills of ${profileConfig.name}.`;
document.querySelector('[data-profile="email-link"]').href = `mailto:${profileConfig.email}`;
document.querySelector('[data-profile="github-link"]').href = profileConfig.github;
document.querySelector('[data-profile="linkedin-link"]').href = profileConfig.linkedin;
document.querySelector('[data-profile="instagram-link"]').href = profileConfig.instagram;
document.querySelector('[data-profile="hire-email"]').href = `mailto:${profileConfig.email}`;
document.querySelector('[data-profile="hire-linkedin"]').href = profileConfig.linkedin;

const upiId = (profileConfig.upiId || '').trim();
const upiIdElement = document.querySelector('#upi-id');
const copyUpiButton = document.querySelector('#copy-upi');
const upiPayButton = document.querySelector('#upi-pay');
const upiNote = document.querySelector('#upi-note');
const mobileUpiPanel = document.querySelector('#mobile-upi-panel');
const mobileUpiCopy = document.querySelector('#mobile-upi-copy');
const copyUpiId = async () => {
  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(upiId);
      copied = true;
    } catch { /* Fall back to the selection based copy below. */ }
  }
  if (!copied) {
    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = upiId;
    temporaryInput.setAttribute('readonly', '');
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    copied = document.execCommand('copy');
    temporaryInput.remove();
  }
  upiNote.textContent = copied
    ? 'UPI ID copied. Open any UPI app and choose Pay to UPI ID.'
    : 'Copy the UPI ID shown above into any UPI app.';
};

if (upiId) {
  upiIdElement.textContent = upiId;
  copyUpiButton.disabled = false;
  const upiIntentUrl = `upi://pay?${new URLSearchParams({ pa: upiId, pn: profileConfig.name, cu: 'INR', tn: 'Coffee contribution' })}`;
  upiPayButton.href = upiIntentUrl;
  document.querySelector('#upi-qr').src = `/api/upi/qr?payload=${encodeURIComponent(upiIntentUrl)}`;
  document.querySelector('#upi-qr-row').hidden = false;
  upiPayButton.classList.remove('is-disabled');
  upiPayButton.removeAttribute('aria-disabled');
  copyUpiButton.addEventListener('click', copyUpiId);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (isAndroid) {
    mobileUpiPanel.hidden = false;
    upiPayButton.firstChild.textContent = 'Pay by any UPI app ';
    mobileUpiCopy.textContent = 'Your phone will show the installed UPI apps. Choose your preferred app, then enter an amount.';
    upiNote.textContent = 'You will review and approve the payment in your UPI app.';
  } else if (isAppleMobile) {
    mobileUpiPanel.hidden = false;
    upiPayButton.href = `gpay://upi/pay?${new URLSearchParams({ pa: upiId, pn: profileConfig.name, cu: 'INR', tn: 'Coffee contribution' })}`;
    upiPayButton.firstChild.textContent = 'Open Google Pay ';
    mobileUpiCopy.textContent = 'Google Pay can open directly here. For another UPI app, copy the ID above and choose Pay to UPI ID.';
    upiNote.textContent = 'Choose an amount and approve it in your UPI app.';
  } else {
    upiPayButton.href = '#upi-id';
    upiPayButton.querySelector('span').textContent = '⧉';
    upiPayButton.firstChild.textContent = 'Copy UPI ID to pay';
    upiPayButton.addEventListener('click', (event) => {
      event.preventDefault();
      copyUpiId();
    });
    upiNote.textContent = 'Desktop browsers cannot open UPI apps. Copy the ID and pay from any UPI app.';
  }
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

document.querySelector('#experience-list').innerHTML = profileConfig.experience.map((role) => {
  const meta = [role.dates, role.location, role.workMode].filter(Boolean);
  const details = role.responsibilities.length
    ? `<ul>${role.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : '<p class="detail-pending">Details will be added when verified.</p>';
  const technologies = role.technologies.length
    ? `<div class="experience-tags" aria-label="Technology stack">${role.technologies.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>`
    : '';
  const architecture = role.architecture?.length
    ? `<div class="architecture"><p class="eyebrow">ILLUSTRATIVE ARCHITECTURE</p><div class="architecture-flow" role="img" aria-label="Generalized component map: API Gateway, Payment module, Ledger module, PostgreSQL, and Apache Kafka.">${role.architecture.map((item) => `<span>${escapeHtml(item)}</span>`).join('<i aria-hidden="true">↔</i>')}</div><p class="architecture-note">${escapeHtml(role.architectureNote)}</p></div>`
    : '';

  return `<article class="experience-item${role.current ? ' is-current' : ''}">
    <span class="timeline-marker" aria-hidden="true"></span>
    <div class="experience-card">
      <div class="experience-card-top"><div><p class="experience-company">${escapeHtml(role.company)}</p><h3>${escapeHtml(role.designation)}</h3></div>${role.current ? '<span class="current-badge"><span class="status-dot"></span>CURRENT</span>' : ''}</div>
      <div class="experience-meta">${meta.map((item) => `<span>${escapeHtml(item)}</span>`).join('<i aria-hidden="true"></i>')}</div>
      <details class="experience-details"${role.responsibilities.length ? ' open' : ''}><summary>Responsibilities &amp; contributions <span class="details-toggle" aria-hidden="true">+</span></summary>${details}${technologies}${architecture}</details>
    </div>
  </article>`;
}).join('');

document.querySelector('#skill-groups').innerHTML = [
  { label: '01 / BUILD', title: 'Languages & frameworks', logos: [['Java', 'java-plain'], ['JavaScript', 'javascript-plain'], ['Python', 'python-plain'], ['Spring', 'spring-original'], ['React', 'react-original'], ['Node.js', 'nodejs-plain']], skills: profileConfig.skills.filter((skill) => ['Java', 'JavaScript', 'Python', 'Spring Boot', 'Spring MVC', 'Hibernate', 'Spring Data JPA', 'FastAPI', 'React.js', 'Node.js'].includes(skill)) },
  { label: '02 / CONNECT', title: 'Systems & data', logos: [['Apache Kafka', 'apachekafka-original'], ['PostgreSQL', 'postgresql-plain'], ['MySQL', 'mysql-plain'], ['MongoDB', 'mongodb-plain']], skills: profileConfig.skills.filter((skill) => ['Microservices', 'REST APIs', 'Apache Kafka', 'PostgreSQL', 'MySQL', 'MongoDB', 'LLMs', 'Ollama', 'Qdrant', 'Prompt Engineering'].includes(skill)) },
  { label: '03 / SHIP', title: 'Tools & cloud', logos: [['Microsoft Azure', 'azure-plain'], ['AWS', 'amazonwebservices-plain-wordmark'], ['Docker', 'docker-plain'], ['Jenkins', 'jenkins-line'], ['GitLab', 'gitlab-plain'], ['Git', 'git-plain']], skills: profileConfig.skills.filter((skill) => ['Microsoft Azure', 'AWS', 'Docker', 'Jenkins', 'GitLab', 'Git', 'Azure Repos', 'Azure Pipelines', 'JUnit', 'Mockito', 'Swagger'].includes(skill)) }
].map((group) => `<div class="skill-group"><span class="skill-index">${group.label}</span><div><h3>${group.title}</h3><div class="skill-logos" aria-label="${group.title} technology logos">${group.logos.map(([name, icon], logoIndex) => `<span class="skill-logo" title="${name}" aria-label="${name}" style="--logo-index:${logoIndex}"><i class="devicon-${icon} colored" aria-hidden="true"></i></span>`).join('')}</div><p>${group.skills.map(escapeHtml).join(' | ')}</p></div></div>`).join('');

const certifications = document.querySelector('#certifications');
certifications.insertAdjacentHTML('beforeend', profileConfig.certifications.map((certification) => {
  const match = certification.match(/\(([^)]+)\)$/);
  const label = match ? escapeHtml(certification.slice(0, match.index).trim()) : escapeHtml(certification);
  return `<span>${label}${match ? ` <b>${escapeHtml(match[1])}</b>` : ''}</span>`;
}).join(''));

document.querySelectorAll('.experience-details').forEach((details) => {
  details.addEventListener('toggle', () => {
    details.querySelector('.details-toggle').textContent = details.open ? '−' : '+';
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.about-grid > *, .experience-heading, .experience-item, .work-heading, .project-card, .work-footnote, .skills-grid > *, .skill-group, .certs, .resume-grid > *, .hire>.page-wrap>.section-label, .hire-card, .contact-inner > *'
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${(index % 3) * 75}ms`);
    revealObserver.observe(element);
  });
}
