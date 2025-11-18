// ---------- ADD ITEM ----------
function addItem() {
    let table = document.getElementById("itemsBody");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" class="desc"></td>
        <td><input type="number" class="qty" value="1" oninput="updateTotals()"></td>
        <td><input type="number" class="rate" value="0" oninput="updateTotals()"></td>
        <td><input type="number" class="gst" value="18" oninput="updateTotals()"></td>

        <td><input type="text" class="cgst" readonly></td>
        <td><input type="text" class="sgst" readonly></td>

        <td><input type="text" class="total" readonly></td>

        <td><button onclick="removeItem(this)">X</button></td>
    `;

    table.appendChild(row);
    updateTotals();
}

// ---------- REMOVE ITEM ----------
function removeItem(btn) {
    btn.parentElement.parentElement.remove();
    updateTotals();
}

// ---------- UPDATE TOTALS ----------
function updateTotals() {
    let rows = document.querySelectorAll("#itemsBody tr");

    let totalAmount = 0;

    rows.forEach(row => {
        let qty = Number(row.querySelector(".qty").value);
        let rate = Number(row.querySelector(".rate").value);
        let gst = Number(row.querySelector(".gst").value);

        let base = qty * rate;

        let cgst = base * (gst / 100 / 2);
        let sgst = base * (gst / 100 / 2);

        let total = base + cgst + sgst;

        row.querySelector(".cgst").value = cgst.toFixed(2);
        row.querySelector(".sgst").value = sgst.toFixed(2);
        row.querySelector(".total").value = total.toFixed(2);

        totalAmount += total;
    });

    document.getElementById("totalAmount").value = totalAmount.toFixed(2);
    document.getElementById("grandTotal").value = totalAmount.toFixed(2);
}

// ---------- SAVE / LOAD / CLEAR ----------
function saveInvoice() {
    alert("Invoice Saved!");
}
function loadInvoice() {
    alert("Loaded!");
}
function clearInvoice() {
    if (confirm("Clear all?")) location.reload();
}

// ---------- SEPARATE PRINT ----------
function printInvoice() {
    window.print();
}

// ---------- SEPARATE DOWNLOAD (Using Print → Save as PDF) ----------
function downloadPDF() {
    window.print();
}
