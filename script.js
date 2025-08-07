let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let start = document.querySelector(".start");
let extratimeBtn = document.querySelector(".extratimeBtn");
let resetBtn = document.querySelector(".resetBtn");
let timertext = document.querySelector(".timertext");
let min = 24;
let sec = 59;
let timer;
function pomodoro(){
timer = setInterval(() => {
timertext.innerHTML = `${min} : ${sec}`;
sec--;
console.log(sec);
if(sec === 0){
min--;
sec = 58;
}
if(min === 0){
min = 24;
sec = 59;
}
}, 1000);
}
start.addEventListener("click",()=>{
pomodoro();
});
extratimeBtn.addEventListener("click",()=>{
min += 5
timertext.innerHTML = `${min} : ${sec}`;
});
resetBtn.addEventListener("click",()=>{
min = 24;
sec = 59;
timertext.innerHTML = `${min} : ${sec}`;
clearInterval(timer);
});




