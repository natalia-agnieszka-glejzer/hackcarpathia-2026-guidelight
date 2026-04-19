fetch('/api/zagrozenia/')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
        }).addTo(window.map);
    });