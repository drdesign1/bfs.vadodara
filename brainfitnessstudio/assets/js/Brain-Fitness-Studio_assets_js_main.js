// Global Accordion Core Execution Engine
document.querySelectorAll('.faq-header').forEach(hdr => {
 hdr.addEventListener('click', () => {
  hdr.parentElement.classList.toggle('active');
 });
});