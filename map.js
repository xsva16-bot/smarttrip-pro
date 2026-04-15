let map;
let markers = [];

// 🏨 hoteles
const hotels = [
{ id:1, name:"Riu Cancún", lat:21.1356, lng:-86.7468, price:3200 },
{ id:2, name:"Hilton CDMX", lat:19.4326, lng:-99.1332, price:2800 },
{ id:3, name:"Emporio Acapulco", lat:16.8531, lng:-99.8237, price:2500 },
{ id:4, name:"Fiesta Americana GDL", lat:20.6597, lng:-103.3496, price:3000 }
];

// 🗺️ iniciar mapa
export function initMap(){

map = L.map("map").setView([23.6,-102.5],5);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
attribution:"OpenStreetMap"
}).addTo(map);

loadHotels(hotels);
}

// 📍 cargar hoteles
function loadHotels(list){

markers.forEach(m => map.removeLayer(m));
markers = [];

list.forEach(h => {

let marker = L.marker([h.lat, h.lng]).addTo(map);

marker.bindPopup(`
<b>${h.name}</b><br>
💰 $${h.price}<br>
<button onclick="addFavorite(${h.id})">❤️ Favorito</button>
`);

markers.push(marker);
});
}

// 🔍 BUSCAR
export function searchHotels(){

let text = document.getElementById("searchInput").value.toLowerCase();
let price = document.getElementById("priceInput").value;

let filtered = hotels.filter(h =>
h.name.toLowerCase().includes(text) &&
(price ? h.price <= price : true)
);

loadHotels(filtered);
}

// 📍 UBICACIÓN
export function locateUser(){

navigator.geolocation.getCurrentPosition(pos=>{

let lat = pos.coords.latitude;
let lng = pos.coords.longitude;

map.setView([lat,lng],12);

L.marker([lat,lng])
.addTo(map)
.bindPopup("📍 Estás aquí")
.openPopup();

});
}

// ❤️ FAVORITOS (LOCALSTORAGE)
export function addFavorite(id){

let favs = JSON.parse(localStorage.getItem("favs")) || [];

if(favs.includes(id)){
favs = favs.filter(f => f !== id);
} else {
favs.push(id);
}

localStorage.setItem("favs", JSON.stringify(favs));

showFavorites();
}

// ❤️ MOSTRAR FAVORITOS
export function showFavorites(){

let favs = JSON.parse(localStorage.getItem("favs")) || [];

let html = favs.map(id => {
let h = hotels.find(x => x.id === id);
return `<p>${h.name} - $${h.price}</p>`;
}).join("");

document.getElementById("favorites").innerHTML = html;
}