let maintext = [];
let i = 0;
let intervalId = null;
const display = document.getElementById("wordDisplay");


const before = document.getElementById("before");
const after = document.getElementById("after");
const focusElem = document.getElementById("focus");

function startReading(){
    i = 0;
    document.getElementById("pauseButton").focus();
    const text = document.getElementById("inputText").value;
    if (!text.trim()) return;
    document.getElementById('reader').scrollIntoView({ behavior: 'smooth' });
    maintext = text.split(/[\s\-–—]+/).filter(word => word !== "");
    
    showWord(maintext[i]);
    play();

}

function showWord(word) {
    const middle = Math.floor(word.length / 3);
    before.textContent = word.slice(0, middle);
    focusElem.textContent  = word[middle];
    after.textContent  = word.slice(middle + 1);
}

function play(){
    clearInterval(intervalId);
    let interval = 60000 / document.getElementById("wpmInput").value;
    intervalId = setInterval(() => {
        i++;
        if (i < maintext.length) {
            showWord(maintext[i]);
        } else {
            clearInterval(intervalId);
        }
    }, interval);
}

function pauseReading() {
    clearInterval(intervalId);
    document.getElementById("resumeButton").focus();
}

function resumeReading() {
    play();
    document.getElementById("pauseButton").focus();
}