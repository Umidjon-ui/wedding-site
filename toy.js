const music = document.getElementById("bg-music");
let isPlaying = false;

function toggleMusic(){
  if(isPlaying){
    music.pause();
    isPlaying = false;
    document.querySelector(".music-btn").innerHTML = "🔇";
  }else{
    music.play();
    isPlaying = true;
    document.querySelector(".music-btn").innerHTML = "🔊";
  }
}

/* 🔥 ENG MUHIM QISM */
function startMusicOnce(){
  music.play().then(()=>{
    isPlaying = true;
  }).catch(()=>{});
}

/* HAR QANDAY HARAKATDA ISHGA TUSHADI */
document.addEventListener("touchstart", startMusicOnce, { once: true });
document.addEventListener("click", startMusicOnce, { once: true });
document.addEventListener("scroll", startMusicOnce, { once: true });




function openMap() {
    window.open("https://maps.google.com?q=qarshi", "_blank");
}

const target = new Date("2026-05-03T18:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = target - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML =
        d + " kun " + h  + ":" + m + ":" + s;
}, 1000);