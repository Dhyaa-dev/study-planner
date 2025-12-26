const subjectInput = document.getElementById("subject");
const examInput = document.getElementById("exam");
const dailyInput = document.getElementById("daily");
const addBtn = document.getElementById("add");
const items = document.getElementById("items");

let editId = null;

function getData() {
    return JSON.parse(localStorage.getItem("study-data") || "[]");
}

function saveData(data) {
    localStorage.setItem("study-data", JSON.stringify(data));
}

function daysLeft(date) {
    return Math.max(
        0,
        Math.ceil((new Date(date) - new Date()) / 86400000)
    );
}

function render() {
    const data = getData();
    items.innerHTML = "";

    data.forEach(item => {
        const row = document.createElement("div");
        row.className = "row";

        row.innerHTML = `
            <div>
                <b>${item.subject}</b>
                <div style="color: var(--muted); font-size: 12px;">
                    ${item.daily || 0} min/day
                </div>
            </div>

            <div>${item.exam}</div>

            <div><b>${daysLeft(item.exam)}</b></div>

            <div class="actions">
                <button class="edit" data-id="${item.id}">Edit</button>
                <button class="del" data-id="${item.id}">Delete</button>
            </div>
        `;

        items.appendChild(row);
    });
}

addBtn.onclick = () => {
    if (!subjectInput.value || !examInput.value) return;

    let data = getData();

    if (editId) {
        data = data.map(item =>
            item.id === editId
                ? {
                    id: editId,
                    subject: subjectInput.value,
                    exam: examInput.value,
                    daily: Number(dailyInput.value)
                }
                : item
        );

        editId = null;
    } else {
        data.push({
            id: Date.now(),
            subject: subjectInput.value,
            exam: examInput.value,
            daily: Number(dailyInput.value)
        });
    }

    saveData(data);

    subjectInput.value = "";
    examInput.value = "";
    dailyInput.value = "";

    render();
};

items.onclick = e => {
    const id = Number(e.target.dataset.id);
    if (!id) return;

    let data = getData();

    if (e.target.classList.contains("del")) {
        data = data.filter(item => item.id !== id);
    }

    if (e.target.classList.contains("edit")) {
        const item = data.find(item => item.id === id);

        subjectInput.value = item.subject;
        examInput.value = item.exam;
        dailyInput.value = item.daily || 0;

        editId = id;
        return;
    }

    saveData(data);
    render();
};

render();