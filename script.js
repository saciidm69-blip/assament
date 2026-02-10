let completed = new Set();

const progressText = document.getElementById("progressText");
const percentText = document.getElementById("percentText");
const progressBar = document.getElementById("progressBar");

function updateProgressUI() {
    const count = completed.size;
    const total = 8;
    const percentage = Math.round((count / total) * 100);

    progressText.textContent = `Progress: ${count} / ${total}`;
    percentText.textContent = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;
}

function markDone(section) {
    completed.add(section);
    updateProgressUI();
}

// Click
clickBtn.onclick = () => {
    clickOutput.textContent = "Single click detected";
    markDone("click");
};

dblClickBtn.ondblclick = () => {
    clickOutput.textContent = "woow";
    markDone("click");
};

// Hover
hoverBox.onmouseover = () => {
    hoverBox.classList.replace('bg-slate-100', 'bg-emerald-500');
    hoverBox.classList.replace('text-slate-400', 'text-white');
    hoverBox.classList.replace('border-slate-200', 'border-emerald-700');
    hoverBox.textContent = "Hover me !";
};

hoverBox.onmouseout = () => {
    hoverBox.classList.replace('bg-emerald-500', 'bg-slate-100');
    hoverBox.classList.replace('text-white', 'text-slate-400');
    hoverBox.classList.replace('border-emerald-700', 'border-slate-200');
    hoverBox.textContent = "Hover over me";
};



// Focus
focusInput.onfocus = () => {
    focusOutput.textContent = "Focused";
    markDone("focus");
};

// Input
liveInput.oninput = () => {
    liveOutput.textContent = liveInput.value;
    markDone("input");
};

selectInput.onchange = e => {
    selectOutput.textContent = e.target.value;
    markDone("input");
};

// Keyboard
keyInput.onkeydown = e => {
    keyOutput.textContent = e.key;
    markDone("keyboard");
};

// Scroll
scrollCard.onscroll = () => {
    scrollOutput.textContent = scrollCard.scrollTop;
    markDone("scroll");
};

// Context menu
contextBox.oncontextmenu = e => {
    e.preventDefault();
    contextCard.style.backgroundColor = "#e0e0e0";
    contextOutput.textContent = "Changed!";
    markDone("context");
};

// Delegation
delegationList.onclick = e => {
    if (e.target.tagName === "LI") {
        delegationOutput.textContent = e.target.textContent;
        markDone("delegation");
    }
};

addItemBtn.onclick = () => {
    const li = document.createElement("li");
    li.textContent = `Dynamic Item ${delegationList.children.length + 1}`;
    delegationList.appendChild(li);
};

// Reset
resetBtn.onclick = () => {
    completed.clear();
    updateProgressUI();
};
