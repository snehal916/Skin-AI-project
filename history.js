
const historyTable = document.getElementById("historyTable");
const emptyMessage = document.getElementById("emptyMessage");
const historyContainer = document.getElementById("historyContainer");
const clearButton = document.getElementById("clearHistory");

function displayHistory() {
    const history = JSON.parse(localStorage.getItem("skinaiHistory")) || [];

    historyTable.innerHTML = "";

    if (history.length === 0) {
        emptyMessage.style.display = "block";
        historyContainer.style.display = "none";
        clearButton.style.display = "none";
        return;
    }

    emptyMessage.style.display = "none";
    historyContainer.style.display = "block";
    clearButton.style.display = "inline-block";

    history.forEach((record) => {
        const row = document.createElement("tr");

        const imageCell = document.createElement("td");
        const img = document.createElement("img");

        img.src = record.image;
        img.alt = "Uploaded skin image";
        img.width = 65;
        img.height = 65;
        img.style.objectFit = "cover";
        img.style.borderRadius = "8px";

        imageCell.appendChild(img);

        const fileCell = document.createElement("td");
        fileCell.textContent = record.fileName || "Uploaded image";

        const dateCell = document.createElement("td");
        dateCell.textContent = record.date || "Date unavailable";

        const statusCell = document.createElement("td");
        statusCell.textContent = "Demo record";

        const actionCell = document.createElement("td");
        const viewButton = document.createElement("button");

        viewButton.textContent = "View Result";
        viewButton.className = "btn btn-sm btn-primary";

        viewButton.addEventListener("click", () => {
            localStorage.setItem("skinaiImage", record.image);
            window.location.href = "result.html";
        });

        actionCell.appendChild(viewButton);

        row.appendChild(imageCell);
        row.appendChild(fileCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        historyTable.appendChild(row);
    });
}

clearButton.addEventListener("click", () => {
    const confirmClear = confirm("Are you sure you want to clear all history?");

    if (confirmClear) {
        localStorage.removeItem("skinaiHistory");
        displayHistory();
    }
});

displayHistory();
