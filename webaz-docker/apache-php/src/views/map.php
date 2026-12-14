<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title></title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="assets/map.css">
  
</head>

<body>
  
  <div id="lightbox" aria-hidden="true">
    <img id="lightbox-img" alt="">
  </div>
  <div class="background-scene"></div>
  <div id="map-wrapper" class="minimized">
    <button id="toggle-size" title="Agrandir/Réduire">⤢</button>
    <div id="map"></div>
  </div>
  <ul id="u3">
    <li><img src="assets/images/tour_eiffel.jpg" class="zoomable" style="width: 150px; height: auto;"></li>
    <li><img src="assets/images/pantheon.jpg" class="zoomable" style="width: 150px; height: auto;"></li>
    <li><img src="assets/images/hdv.jpg" class="zoomable" style="width: 300px; height: auto;"></li>
    <li><img src="assets/images/verdun.jpg" class="zoomable" style="width: 150px; height: auto;"></li>
    <li><img src="assets/images/rennes.jpg" class="zoomable" style="width: 150px; height: auto;"></li>
    <li><img src="assets/images/champs_elysee.jpg" class="zoomable" style="width: 300px; height: auto;"></li>
    
  </ul id="u3">
  <ul>

    <ul id="u2">
      <button id="inventaire" >inventaire</button>
      <button id="inventaire" >inventaire</button>
      <button id="inventaire" >inventaire</button>
      <button id="inventaire" >inventaire</button>
    </ul id="u2">
    <button >solution</button>
   <button id="reponse" >résoudre l'enigme</button>
   <dialog id="popup-reponse">
  <h2>Donner Reponse</h2>
  <p>Choix:</p>
  <button id="fermer-reponse">Fermer</button>
</dialog>
  </ul>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script src="assets/map.js"></script>
</body>
</html>