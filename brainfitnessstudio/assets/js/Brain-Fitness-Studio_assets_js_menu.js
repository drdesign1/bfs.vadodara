// Mobile Menu Toggle Control Functionality
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
 const list = document.getElementById('nav-menu-list');
 list.style.display = list.style.display === 'flex' ? 'none' : 'flex';
 list.style.flexDirection = 'column';
});