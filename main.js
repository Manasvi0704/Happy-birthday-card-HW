//Birthday wish alert 
function showWish(){
    alert("Have A fantastic Day Muneet")
}
//Slideshow Logic
const images=['1.jpg','2.png','3.png'];
let index=0;
const slide=document.getElementById('slide');

function ShowSlide(){
    slide.src=images[index];

}

function nextSlide() {
    index=(index+1)% images.length;
    ShowSlide()

}

function prevSlide() {
    index=(index+1)% images.length;
    ShowSlide()

}

ShowSlide()     //Initialize on load

//Confetti Animation
for(let i=0; i<50; i++){
    const confetti=document.createElement('div');
    confetti.classList.add('conffeti');
    confetti.style.left=Math.random()*100+"vw";
   confetti.style.backgroundColor=`hsl(${Math.random()*360},100%,70%)`;
   confetti.style.animationDuration=(Math.random()*2+2)+'s';
   document.body.appendChild(confetti);
}






