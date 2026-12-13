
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

