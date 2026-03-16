document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const lock = () => body.style.overflow = 'hidden';
  const unlock = () => body.style.overflow = '';

  document.querySelectorAll('.lang-trigger').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.lang').forEach(w => {
      if (!w.contains(e.target)) w.classList.remove('open');
    });
  });

  const drawer = document.querySelector('.drawer');
  const burger = document.querySelector('.burger');
  const closeDrawer = document.querySelector('.drawer-close');
  const drawerBg = document.querySelector('.drawer-bg');
  const modal = document.querySelector('#privacy-modal');
  const openModalBtns = document.querySelectorAll('.open-privacy');
  const closeModalBtns = document.querySelectorAll('.close-modal');

  const trapFocus = (container) => {
    const list = container.querySelectorAll('a,button,input,[tabindex]:not([tabindex="-1"])');
    if (!list.length) return () => {};
    const first = list[0];
    const last = list[list.length - 1];
    const handler = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    container.addEventListener('keydown', handler);
    first.focus();
    return () => container.removeEventListener('keydown', handler);
  };

  let releaseTrap = () => {};
  const openDrawerFn = () => { drawer.classList.add('open'); lock(); releaseTrap = trapFocus(drawer.querySelector('.drawer-panel')); };
  const closeDrawerFn = () => { drawer.classList.remove('open'); unlock(); releaseTrap(); };
  if (burger) burger.addEventListener('click', openDrawerFn);
  if (closeDrawer) closeDrawer.addEventListener('click', closeDrawerFn);
  if (drawerBg) drawerBg.addEventListener('click', closeDrawerFn);

  const openModal = () => { modal.classList.add('open'); lock(); releaseTrap = trapFocus(modal.querySelector('.modal-panel')); };
  const closeModal = () => { modal.classList.remove('open'); unlock(); releaseTrap(); };
  openModalBtns.forEach(b => b.addEventListener('click', openModal));
  closeModalBtns.forEach(b => b.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawerFn(); closeModal(); }
  });

  document.querySelectorAll('.faq-item button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      document.querySelectorAll('.faq-item').forEach(i => { if (i !== item) i.classList.remove('open'); });
      item.classList.toggle('open');
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.remove('pre');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => { el.classList.add('pre'); io.observe(el); });
});
