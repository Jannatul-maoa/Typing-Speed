const quotes = [
  "Practice makes a man perfect.",
  "JavaScript is fun to learn.",
  "Coding improves problem solving skills.",
  "Fast typing increases productivity."
];

let startTime, timer;
let errors = 0;

function startTest(){
  const quote = quotes[Math.floor(Math.random()*quotes.length)];

  document.getElementById("quote").innerText = quote;
  document.getElementById("input").value = "";
  document.getElementById("input").disabled = false;
  document.getElementById("input").focus();

  errors = 0;
  document.getElementById("errors").innerText = 0;

  startTime = new Date();
  document.getElementById("time").innerText = 0;
  document.getElementById("wpm").innerText = 0;

  clearInterval(timer);
  timer = setInterval(updateTime, 1000);
}

function updateTime(){
  let currentTime = Math.floor((new Date() - startTime)/1000);
  document.getElementById("time").innerText = currentTime;
}

document.getElementById("input").addEventListener("input", function(){
  let quote = document.getElementById("quote").innerText;
  let typed = this.value;

  let wordsTyped = typed.trim().split(" ").length;
  let time = Math.max((new Date() - startTime)/60000, 0.01);
  let wpm = Math.round(wordsTyped / time);

  document.getElementById("wpm").innerText = wpm;

  errors = 0;
  for(let i=0;i<typed.length;i++){
    if(typed[i] !== quote[i]) errors++;
  }
  document.getElementById("errors").innerText = errors;
});