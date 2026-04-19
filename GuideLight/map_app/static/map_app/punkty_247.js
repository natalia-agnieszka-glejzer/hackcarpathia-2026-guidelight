function load247Points() {
    const bounds = window.map.getBounds();
    const bbox = `${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()}`;

    const query = `
        [out:json][timeout:25];
        (
            node["amenity"~"police|hospital"](${bbox});
            way["amenity"~"police|hospital"](${bbox});
            node["amenity"~"fuel|pharmacy"]["opening_hours"="24/7"](${bbox});
        );
        out body; >; out skel qt;
    `;

    // fetch('https://overpass-api.de/api/interpreter'...)
}
setTimeout(load247Points, 3000);