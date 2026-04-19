window.map = L.map('map', { zoomControl: false }).setView([50.0412, 21.9991], 14);

const darkLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 });
const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19 });

darkLayer.addTo(window.map);
L.control.layers({ "Ciemna Mapa": darkLayer, "Satelita": satelliteLayer }, {}, { position: 'topright' }).addTo(window.map);

L.circleMarker([50.0412, 21.9991], { color: '#FFC300', radius: 10, fillOpacity: 0.8 }).addTo(window.map).bindPopup("Twoja lokalizacja");