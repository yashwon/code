// initalize of input and text
const inputEl = document.getElementById("input");
const textEl = document.getElementById("text");
let a = textEl.textContent;
let chars = []
textEl.textContent = "";

// initalize of interval
let startTime = null;
let endTime = null;

//initialize of char count
let currentIndex = 0;
let prevsChar = 0;
let correctAns = 0;
let wrondAns = 0;

// initialize of "|"(vertical Bar)
const caret = document.createElement("span");
caret.classList.add("caret");


// add to each element to chars  and checking each element 
a.split("").forEach((each, i) => {
    const spans = document.createElement("span");
    spans.textContent = each;
    textEl.appendChild(spans);
    chars.push(spans);
});

// adding "|"(vertical Bar) before the index 0
textEl.insertBefore(caret, chars[0]);

//adding event listener to input to check the text
inputEl.addEventListener("input", () => {
    let value = inputEl.value;
    // checking whether the typing is started if started run the interval
    if (!startTime && value.length > 0) {
        startTime = new Date();
        caret.classList.add("typing");
    }
    // if user types the wrong char and click the backspace it should move the back
    if (value.length < prevsChar) {
        if (currentIndex > 0) {
            currentIndex--;
            if (chars[currentIndex].style.color === "white") {
                correctAns--;
            } else if (chars[currentIndex].style.color === "red") {
                wrondAns--;
            }
            chars[currentIndex].style.color = "";
        }
        moveCaret();
        prevsChar = value.length;
        return;
    }
    // if after the word if you wrote any error in the sentence it should no tmove to nxt word
    const wordEnd = findWordEnd(currentIndex); // it will call the function check the is it space or not 
    const typedChar = value[value.length - 1];
    if (currentIndex >= wordEnd && typedChar !== " ") {
        inputEl.value = value.slice(0, value.length - 1);
        return;
    }
    const expectedChar = chars[currentIndex]?.textContent;
    if (!expectedChar) return;
    // it checks whether user typing element is equal to each element in text if not show the red color
    if (typedChar === expectedChar) {
        chars[currentIndex].style.color = "white";
        correctAns++;
    } else if (typedChar === " ") {
        inputEl.value = value.slice(0, value.length - 1);
        return;
    } else {
        chars[currentIndex].style.color = "red";
        wrondAns++;
    }

    currentIndex++;
    moveCaret(); // it will call the function and the "|"(Vertical Bar)moves according to text
    prevsChar = value.length;
    // if user finish the sentence it should end the interval and it should call showReults function 
    if (currentIndex + 1 === chars.length) {
        endTime = new Date();
        inputEl.disabled = true;
        caret.style.display = "none";
        showResults();
    }
});

function findWordEnd(index) {
    for (let i = index; i < chars.length; i++) {
        if (chars[i].textContent === " ") {
            return i;
        }
    }
    return chars.length;
}

function moveCaret() {
    if (currentIndex < chars.length) {
        textEl.insertBefore(caret, chars[currentIndex]);
    } else {
        textEl.appendChild(caret);
    }
}
function showResults() {
    const timeSec = Math.round((endTime - startTime) / 1000);
    const timeMin = timeSec / 60;
    const wpm = Math.round((correctAns / 5) / timeMin);
    const accuracy = Math.round((correctAns / (correctAns + wrondAns)) * 100);
    document.getElementById("time").textContent = timeSec;
    document.getElementById("wpm").textContent = wpm;
    document.getElementById("accuracy").textContent = accuracy;
    document.getElementById("chars").textContent = correctAns + wrondAns;
    textEl.style.display = "none";
    document.getElementById("results").style.display = "grid";
}




