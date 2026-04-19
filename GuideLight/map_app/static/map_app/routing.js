
let currentRouteControl = null;

function wyznaczTraseBezpieczna(startLat, startLng, endLat, endLng) {
    if (currentRouteControl) {
        window.map.removeControl(currentRouteControl);
    }

    currentRouteControl = L.Routing.control({
        waypoints: [
            L.latLng(startLat, startLng),
            L.latLng(endLat, endLng)
        ],
        language: 'pl',
        routeWhileDragging: false,
        addWaypoints: false,
        show: false,
        lineOptions: {
            styles: [{ color: '#FFC300', opacity: 0.9, weight: 6, dashArray: '10, 10' }] // Stylowanie linii w barwach GuideLight
        }
    }).addTo(window.map);
}

