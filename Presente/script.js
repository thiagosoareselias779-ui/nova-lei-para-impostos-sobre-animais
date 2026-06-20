function continuar(){
    document.getElementById("tela1").style.display="none";
    document.getElementById("tela2").style.display="block";

    document.body.classList.add("tela2");

    textoAnimado();
    musica();
    contador();
    estrelas();
    coracoes();
    slideshow();

    setTimeout(()=>{
        document.getElementById("botaoFinal").style.display="inline-block";
    },5000);
}

/* TEXTO */
function textoAnimado(){
let txt = `Karol...

Você é a pessoa mais importante da minha vida.

Desde 03/11 às 17:30 tudo mudou.

E desde 12/06 eu tenho certeza do que quero.

Eu vou estar com você sempre ❤️`;

let i=0;
let el=document.getElementById("texto");

let interval=setInterval(()=>{
    el.innerHTML += txt[i]==="\n"?"<br>":txt[i];
    i++;
    if(i>=txt.length) clearInterval(interval);
},40);
}

/* MUSICA */
function musica(){
let m=document.getElementById("musica");
m.volume=0;
m.play().catch(()=>{});

let v=0;
let fade=setInterval(()=>{
    if(v<0.4){v+=0.02; m.volume=v;}
    else clearInterval(fade);
},80);
}

/* CONTADOR */
function contador(){
const start=new Date("2025-11-03T17:30:00");

setInterval(()=>{
let now=new Date();
let diff=now-start;

let d=Math.floor(diff/86400000);
let h=Math.floor(diff/3600000)%24;
let m=Math.floor(diff/60000)%60;

document.getElementById("contador").innerHTML=
`💖 ${d} dias ${h}h ${m}m juntos`;
},1000);
}

/* ESTRELAS */
function estrelas(){
for(let i=0;i<40;i++){
let s=document.createElement("div");
s.className="star";
s.style.left=Math.random()*window.innerWidth+"px";
s.style.top=Math.random()*window.innerHeight+"px";
document.body.appendChild(s);
}
}

/* CORAÇÕES */
function coracoes(){
setInterval(()=>{
let h=document.createElement("div");
h.className="heart";
h.innerHTML="❤️";
h.style.left=Math.random()*window.innerWidth+"px";
h.style.fontSize=Math.random()*20+10+"px";
document.body.appendChild(h);

setTimeout(()=>h.remove(),6000);
},500);
}

/* SLIDESHOW */
function slideshow(){
let imgs=document.querySelectorAll(".slides img");
let i=0;

setInterval(()=>{
imgs.forEach(img=>img.style.display="none");
imgs[i].style.display="inline-block";
i=(i+1)%imgs.length;
},2000);
}

/* BOTÃO FINAL CINEMA */
document.addEventListener("DOMContentLoaded",()=>{
document.getElementById("botaoFinal").onclick=()=>{

document.body.style.background="#000";

document.getElementById("tela2").innerHTML=`
<h1 style="color:#000000; text-shadow:0 0 10px rgba(6, 0, 0, 0.6);">
Você é tudo pra mim ❤️
</h1>

<p style="color:#000000; text-shadow:0 0 8px rgba(0, 0, 0, 0.6);">
Nada vai mudar isso.
E tudo que a gente venha passar você pode sempre contar comigo meu amor.
</p>
`;

setInterval(()=>{
let f=document.createElement("div");
f.innerHTML="🎆";
f.style.position="absolute";
f.style.left=Math.random()*window.innerWidth+"px";
f.style.top="100vh";
f.style.fontSize="20px";
document.body.appendChild(f);

setTimeout(()=>f.remove(),3000);
},200);
};
});