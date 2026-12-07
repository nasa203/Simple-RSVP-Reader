pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";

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



document.getElementById("fileInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    let text = "";
    try {
    const name = file.name.toLowerCase();
    const buffer = await file.arrayBuffer();
    if (name.endsWith(".txt")) {
        text = await file.text();
    } else if (name.endsWith(".docx")) {
        const result = await mammoth.extractRawText({ arrayBuffer: buffer });
        text = result.value;
    } else if (name.endsWith(".pdf")) {
        const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
        for (let p = 1; p <= pdf.numPages; p++) {
            const page = await pdf.getPage(p);
            const content = await page.getTextContent();
            text += content.items.map(item => item.str).join(" ") + " ";
        }
    } else {
        alert("Unsupported file type. Please upload a .txt, .docx, or .pdf file.");
        return;
    }
    } catch (error) {
        console.error("Error reading file:", error);
        alert("An error occurred while reading the file. Please try again.");
        return;
    }
    document.getElementById("inputText").value = text;
});