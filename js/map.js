window.onload = function() {
    var map = L.map('map').setView([37.9038, -122.0996], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
    }).addTo(map);

    var locations = [
        [37.7749, -122.4194], // San Francisco
        [37.7849, -122.4094], // San Francisco
        [37.8267, -122.2697], // Emeryville
        [37.87159, -122.27275], // Berkeley
        [37.802663456, -122.26916559], // Oakland
        [37.9038, -122.0996], // Walnut Creek
        [37.997417, -122.133598], // Martinez
        [38.01714, -122.28858] // Hercules
    ];

    locations.forEach(function(location) {
        L.marker(location).addTo(map);
    });
};