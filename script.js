const startDate = new Date("2026-07-07T00:00:00");
const today = new Date(); today.setHours(0,0,0,0);
const elapsed = Math.floor((today-startDate)/(1000*60*60*24));
document.getElementById("days").textContent = Math.max(0,elapsed).toLocaleString("ms-MY");

const dialog=document.getElementById("dialog");
document.getElementById("open").addEventListener("click",()=>dialog.showModal());
document.getElementById("close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});

const messages=[
"AINUR NAJIHAH, you are my comel jelita. I love you so much! 🌷😘",
"Satu konflik bukan penamat kisah kita. Semoga kita terus berbincang dan saling memahami. ❤️",
"I tetap sayang you, babyy. Sending you lots of kisses! 😘💋"
];let i=0;
document.getElementById("surprise").addEventListener("click",()=>{
 document.getElementById("message").textContent=messages[i++%messages.length];
 for(let n=0;n<18;n++){const h=document.createElement("span");h.textContent=["❤️","💕","💗","💖","😘"][Math.floor(Math.random()*5)];h.style.left=Math.random()*100+"vw";h.style.fontSize=(16+Math.random()*22)+"px";h.style.animationDuration=(3+Math.random()*3)+"s";document.querySelector(".hearts").appendChild(h);h.addEventListener("animationend",()=>h.remove());}
});
