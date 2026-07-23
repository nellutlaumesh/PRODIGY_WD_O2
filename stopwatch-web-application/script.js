let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay(){

let time = Date.now() - startTime + elapsedTime;

let milliseconds = time % 1000;
let seconds = Math.floor(time/1000)%60;
let minutes = Math.floor(time/60000)%60;
let hours = Math.floor(time/3600000);

display.innerHTML =
String(hours).padStart(2,'0')+" : "+
String(minutes).padStart(2,'0')+" : "+
String(seconds).padStart(2,'0')+" : "+
String(milliseconds).padStart(3,'0');
}

document.getElementById("start").onclick=function(){

if(!timerInterval){
startTime = Date.now();
timerInterval = setInterval(updateDisplay,10);
}

};

document.getElementById("pause").onclick=function(){

clearInterval(timerInterval);
timerInterval=null;
elapsedTime += Date.now()-startTime;

};

document.getElementById("reset").onclick=function(){

clearInterval(timerInterval);
timerInterval=null;
startTime=0;
elapsedTime=0;

display.innerHTML="00 : 00 : 00 : 000";

lapList.innerHTML="";

};

document.getElementById("lap").onclick=function(){

if(timerInterval){

let li=document.createElement("li");

li.innerHTML=display.innerHTML;

lapList.appendChild(li);

}

};