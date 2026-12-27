document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Contact form: delivered to info@adlea.org via FormSubmit
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.querySelector('#form-status');
      const btn = form.querySelector('button[type="submit"]');
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();
      if (!name || !email || !message) {
        note.className = 'form-note form-status-error';
        note.textContent = 'Please add your name, email, and message.';
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Sending…';
      note.className = 'form-note';
      note.textContent = '';
      fetch('https://formsubmit.co/ajax/info@adlea.org', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: 'New message from adlea.org',
          _template: 'table'
        })
      })
        .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
        .then(() => {
          form.reset();
          btn.textContent = 'Message Sent';
          note.className = 'form-note form-status-success';
          note.textContent = 'Thank you for reaching out. We will be in touch soon.';
          note.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(() => {
          btn.disabled = false;
          btn.textContent = 'Send Message';
          note.className = 'form-note form-status-error';
          note.textContent = 'Your message could not be sent from this page. Please email info@adlea.org directly.';
        });
    });
  }
});

/* menu:start - top menu items only open their list */
(() => {
  const set = (li, on) => { li.classList.toggle('open', on); li.querySelector('.nav-top').setAttribute('aria-expanded', on); };
  const closeAll = (except) => document.querySelectorAll('.nav-links > li.open').forEach(li => { if (li !== except) set(li, false); });
  document.addEventListener('click', (e) => {
    const top = e.target.closest('.nav-top');
    if (top) { const li = top.parentElement; closeAll(li); set(li, !li.classList.contains('open')); }
    else if (!e.target.closest('.dropdown')) closeAll();
  });
  // Footer: For Schools, For Educators, LEHZU and Events open the matching menu at the top
  let held = false;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.footer-menu');
    if (!b) return;
    const top = [...document.querySelectorAll('.nav-top')].find(t => t.firstChild.textContent.trim() === b.textContent.trim());
    if (!top) return;
    const toggle = document.querySelector('.nav-toggle');
    if (toggle.offsetWidth) { document.querySelector('.nav-links').classList.add('open'); toggle.setAttribute('aria-expanded', 'true'); }
    window.scrollTo({ top: 0, behavior: 'instant' });
    closeAll(); set(top.parentElement, true); held = true;
    top.focus({ preventScroll: true });
  });
  document.addEventListener('pointerover', (e) => {
    if (held && !e.target.closest('.nav-links')) return;
    held = false;
    if (e.pointerType === 'mouse' && window.innerWidth > 900) closeAll(e.target.closest('.nav-links > li'));
  });
  document.addEventListener('focusin', (e) => { if (window.innerWidth > 900) closeAll(e.target.closest('.nav-links > li')); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
})();
/* menu:end */

/* Share Your Story form: delivered to stories@adlea.org via FormSubmit */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#story-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = document.querySelector('#form-status');
    const btn = form.querySelector('button[type="submit"]');
    const v = (id) => form.querySelector('#story-' + id).value.trim();
    btn.disabled = true;
    btn.textContent = 'Sending…';
    note.className = 'form-note';
    note.textContent = '';
    fetch('https://formsubmit.co/ajax/stories@adlea.org', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: v('name'),
        email: v('email'),
        role: v('role'),
        school: v('school'),
        story: v('text'),
        confirmed: '18 or older; parent or guardian if the story is about a child',
        _replyto: v('email'),
        _subject: 'New story from adlea.org',
        _template: 'table'
      })
    })
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(() => {
        form.reset();
        btn.textContent = 'Story Sent';
        note.className = 'form-note form-status-success';
        note.textContent = 'Thank you for sharing your story. We will be in touch soon.';
        note.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(() => {
        btn.disabled = false;
        btn.textContent = 'Send My Story';
        note.className = 'form-note form-status-error';
        note.textContent = 'Your story could not be sent from this page. Please email stories@adlea.org directly.';
      });
  });
});

/* Job application: show a thank-you note after FormSubmit redirects back */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#apply-form');
  if (!form) return;
  if (new URLSearchParams(location.search).get('applied') === '1') {
    const note = document.querySelector('#apply-status');
    note.className = 'form-note form-status-success';
    note.textContent = 'Thank you! Your application has been sent. We will be in touch.';
    form.hidden = true;
  }
});
