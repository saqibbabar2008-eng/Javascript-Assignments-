let eid = new Date(2026, 4, 27).getTime();
let now = new Date().getTime();

let diff = eid - now;

let days = Math.floor(diff / (1000 * 60 * 60 * 24));
let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
let seconds = Math.floor((diff % (1000 * 60)) / 1000);

console.log(days, " din ", hours, " ghantay ", minutes, " minute ", seconds, " second ");