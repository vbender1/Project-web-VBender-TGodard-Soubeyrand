const popup = document.getElementById('popup-tuto');

document.getElementById('tuto').addEventListener('click', function () {
  popup.showModal();
});

document.getElementById('fermer-tuto').addEventListener('click', function () {
  popup.close();
});