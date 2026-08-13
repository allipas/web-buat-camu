const messages = [
  "camu tuh lucu programnya cuma memperjelas fakta.",
  "semoga dengan ini mood camu baikk agii .",
  "acu minta maaf ya kalaw ada foto camu hihi.",
  "camu hali ini pasti cape banget jangan lupa istirahat yaps.",
  "peringatan ⚠️: terlalu lucu dapat menyebabkan orang lain iri.",
  "server mengatakan: camu aman.",
  "plot twist: tombol ini sebenarnya tidak punya tujuan.",
  "satu hal yang pasti: foto camu lebih lucu daripada website ini."
];

let count = 0;
const countEl = document.getElementById("clickCount");
const hearts = document.getElementById("hearts");

function addClick(n=1){
  count += n;
  countEl.textContent = count;
}

function makeHearts(amount=12){
  for(let i=0;i<amount;i++){
    const h=document.createElement("div");
    h.className="heart";
    h.textContent=["♡","♥","💗","✨"][Math.floor(Math.random()*4)];
    h.style.left=Math.random()*100+"vw";
    h.style.bottom=(-20-Math.random()*30)+"px";
    h.style.animationDuration=(2.2+Math.random()*2.2)+"s";
    hearts.appendChild(h);
    setTimeout(()=>h.remove(),5000);
  }
}

document.getElementById("randomBtn").onclick=()=>{
  addClick();
  document.getElementById("randomMessage").textContent =
    messages[Math.floor(Math.random()*messages.length)];
  makeHearts(7);
};

const modal=document.getElementById("modal");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");

document.getElementById("surpriseBtn").onclick=()=>{
  addClick();
  modalTitle.textContent="ketemu! 🎀";
  modalText.textContent="Kejutan ini resmi dibuka.acu cuman mau bilang kalaw camu ucuu hihi.";
  modal.classList.add("show");
  makeHearts(25);
};

document.getElementById("loveBtn").onclick=()=>{
  addClick();
  modalTitle.textContent="♡ special delivery ♡";
  modalText.textContent="Semoga ada lebih banyak hari baik, lebih banyak ketawa, dan lebih sedikit overthinking.";
  modal.classList.add("show");
  makeHearts(40);
};

document.getElementById("closeModal").onclick=()=>modal.classList.remove("show");
document.getElementById("modalBtn").onclick=()=>modal.classList.remove("show");
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});

document.getElementById("scrollGallery").onclick=()=>{
  document.getElementById("gallery").scrollIntoView({behavior:"smooth"});
  addClick();
};

const photos=[
  "foto/foto1.jpg","foto/foto2.jpg","foto/foto3.jpg","foto/foto4.jpg"
];
let current=0;
const lightbox=document.getElementById("lightbox");
const lightImage=document.getElementById("lightImage");
const lightCaption=document.getElementById("lightCaption");

function openPhoto(i){
  current=i;
  lightImage.src=photos[current];
  lightCaption.textContent=`foto ${current+1} / ${photos.length}`;
  lightbox.classList.add("show");
}
document.querySelectorAll(".photo-card").forEach(card=>{
  card.onclick=()=>openPhoto(Number(card.dataset.index));
});
document.getElementById("lightClose").onclick=()=>lightbox.classList.remove("show");
document.getElementById("lightPrev").onclick=()=>{
  current=(current-1+photos.length)%photos.length;
  openPhoto(current);
};
document.getElementById("lightNext").onclick=()=>{
  current=(current+1)%photos.length;
  openPhoto(current);
};
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.classList.remove("show")});
document.addEventListener("keydown",e=>{
  if(!lightbox.classList.contains("show")) return;
  if(e.key==="Escape") lightbox.classList.remove("show");
  if(e.key==="ArrowLeft") document.getElementById("lightPrev").click();
  if(e.key==="ArrowRight") document.getElementById("lightNext").click();
});

const runaway=document.getElementById("runawayBtn");
let attempts=0;
runaway.addEventListener("mouseenter",moveButton);
runaway.addEventListener("touchstart",(e)=>{e.preventDefault();moveButton()});

function moveButton(){
  attempts++;
  addClick();
  const box=runaway.parentElement.getBoundingClientRect();
  const maxX=Math.max(0,box.width-220);
  const maxY=Math.max(0,box.height-100);
  runaway.style.position="absolute";
  runaway.style.left=(Math.random()*maxX)+"px";
  runaway.style.top=(Math.random()*maxY)+"px";
  document.getElementById("gameText").textContent =
    attempts<3 ? "hehe, hampir." : attempts<6 ? "masih ngejar juga?" : "ya ampun, tombolnya dikejar 😭";
}

const music=document.getElementById("music");
const musicBtn=document.getElementById("musicBtn");
let playing=false;
musicBtn.onclick=async()=>{
  addClick();
  try{
    if(!playing){await music.play();playing=true;musicBtn.textContent="⏸";}
    else{music.pause();playing=false;musicBtn.textContent="♫";}
  }catch{
    modalTitle.textContent="sempurna 🎵";
    modalText.textContent="sempurna.mp3";
    modal.classList.add("show");
  }
};

document.getElementById("themeBtn").onclick=()=>{
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
};

setInterval(()=>makeHearts(1),1800);
