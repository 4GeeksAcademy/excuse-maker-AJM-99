import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
let who = ['Un dinosaurio ', 'Un coche ', 'Una plamera ', 'La vecina '];
let action = ['se comió ', 'asesinó ', 'disparó ', 'vendió '];
let what = [' a mi hermana ', 'al vecino ', ' a mi agaporni ', 'a mi prima de Cuenca '];
let when = ['mientras iba camino al trabajo.', 'cuando salía de casa.', 'mientras me preparaba para ir al gimnasio.', 'de camino a misa.'];

let excusa = who[Math.floor(Math.random()*who.length)] + action[Math.floor(Math.random()*action.length)] + what[Math.floor(Math.random()*what.length)] + when[Math.floor(Math.random()*when.length)];


  document.getElementById("excusa").innerHTML = excusa;
};
