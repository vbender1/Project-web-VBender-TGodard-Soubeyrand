
const map = L.map('map', {
}).setView([48.8566, 2.3522], 6);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);


const wrapper = document.getElementById('map-wrapper');
const toggleBtn = document.getElementById('toggle-size');

toggleBtn.addEventListener('click', (e) => {
  e.stopPropagation(); 
  wrapper.classList.toggle('expanded');
  wrapper.classList.toggle('minimized');
});

const resizeObserver = new ResizeObserver(() => {
  map.invalidateSize();
});
resizeObserver.observe(wrapper);


const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.zoomable').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.dataset.full || img.src; 
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
  });
});

lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});


const popup = document.getElementById('popup-reponse');

document.getElementById('reponse').addEventListener('click', function () {
  popup.showModal();
});

document.getElementById('fermer-reponse').addEventListener('click', function () {
  popup.close();
});