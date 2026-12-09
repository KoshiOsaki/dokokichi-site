const drawer = document.getElementById('drawer');
const setOpen = (open) => drawer.classList.toggle('hidden', !open);
document.getElementById('menu-open').addEventListener('click', () => setOpen(true));
document.getElementById('menu-close').addEventListener('click', () => setOpen(false));
document.getElementById('drawer-overlay').addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
