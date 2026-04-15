import { initMap, searchHotels, locateUser, addFavorite, showFavorites } from "./map.js";

window.searchHotels = searchHotels;
window.locateUser = locateUser;
window.addFavorite = addFavorite;

window.addEventListener("load", ()=>{
initMap();
showFavorites();
});