 const sections=document.querySelectorAll(".content,.text");

window.addEventListener("scroll",()=>{

sections.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<window.innerHeight-120){

sec.classList.add("show");

}

});

});

sections.forEach(sec=>{

sec.classList.add("fade");

});