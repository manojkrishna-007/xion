/* ==========================================================================
   XION — Lightweight Page Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* 2. Simple Contact Form Dispatch */
  const EMAIL = 'xion.technologyteam@gmail.com';
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const mailtoBtn = document.getElementById('mailtoBtn');
  const copyBtn = document.getElementById('copyBtn');
  const resetBtn = document.getElementById('resetBtn');

  let latestCopyText = '';

  const validate = (form) => {
    let ok = true;
    form.querySelectorAll('.field').forEach((f) => f.classList.remove('has-error'));
    form.querySelectorAll('[required]').forEach((el) => {
      const val = el.value.trim();
      const validEmail = el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!val || !validEmail) {
        ok = false;
        el.closest('.field')?.classList.add('has-error');
      }
    });
    return ok;
  };

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(contactForm)) return;

    const d = new FormData(contactForm);
    const name = String(d.get('name') || '').trim();
    const email = String(d.get('email') || '').trim();
    const company = String(d.get('company') || '').trim();
    const message = String(d.get('message') || '').trim();

    const subject = company ? `[XION Inquiry] ${company} (${name})` : `[XION Inquiry] ${name}`;
    const bodyLines = [
      'Hello XION Team,',
      '',
      `Name: ${name}`,
      `Email: ${email}`
    ];
    if (company) bodyLines.push(`Company: ${company}`);
    bodyLines.push('', 'Message:', message);

    const body = bodyLines.join('\n');
    latestCopyText = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;

    contactForm.hidden = true;
    if (formSuccess) formSuccess.hidden = false;
    if (mailtoBtn) {
      mailtoBtn.setAttribute(
        'href',
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      );
    }
    if (copyBtn) copyBtn.textContent = 'Copy Message';
  });

  copyBtn?.addEventListener('click', async () => {
    if (!latestCopyText) return;
    try {
      await navigator.clipboard.writeText(latestCopyText);
      copyBtn.textContent = 'Copied';
    } catch {
      const ta = document.createElement('textarea');
      ta.value = latestCopyText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      copyBtn.textContent = 'Copied';
    }
  });

  resetBtn?.addEventListener('click', () => {
    contactForm?.reset();
    if (formSuccess) formSuccess.hidden = true;
    if (contactForm) contactForm.hidden = false;
  });

  /* 3. Footer Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
