const titleEl=document.querySelector("#lineargradient");
const body=document.body;
const btnEl=document.querySelector("#btn");

function getRandomDegre(){
return Math.trunc(Math.random()*360);
}
function getRandomColor(){
    const r=Math.trunc(Math.random()*256);
    const g=Math.trunc(Math.random()*256);
    const b=Math.trunc(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}
function getLinerGradient(){
     const color1 = getRandomColor();
    const color2 = getRandomColor();
    const color3 = getRandomColor(); 
    const degre=getRandomDegre()

    const gradient=`linear-gradient(${degre}deg,${color1},${color2},${color3})`;
    body.style.background=gradient;
    titleEl.textContent=gradient;
}
function copyToClipboard() {
    if (!titleEl.textContent) return; 
    
    navigator.clipboard.writeText(titleEl.textContent); 
    alert("3 talik gradient kodi nusxalandi! ✅");
}
titlEl.addEventListener("click", copyToClipboard);