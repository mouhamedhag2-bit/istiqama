// حفظ البيانات
function saveData() {
    const rows = [];
    document.querySelectorAll('#tableBody tr').forEach(row => {
        rows.push({
            orderName: row.querySelector('.orderName').value,
            sewingPrice: row.querySelector('.sewingPrice').value,
            fabricPrice: row.querySelector('.fabricPrice').value,
            fabricLength: row.querySelector('.fabricLength').value,
            quantity: row.querySelector('.quantity').value,
            prepaid: row.querySelector('.prepaid').value,
            postpay: row.querySelector('.postpay').value
        });
    });
    localStorage.setItem('hijabOrders', JSON.stringify(rows));
}

// تحميل البيانات
function loadData() {
    const rows = JSON.parse(localStorage.getItem('hijabOrders') || '[]');
    rows.forEach(data => {
        addRow(); // تضيف صف جديد
        const lastRow = document.querySelector('#tableBody tr:last-child');
        lastRow.querySelector('.orderName').value = data.orderName;
        lastRow.querySelector('.sewingPrice').value = data.sewingPrice;
        lastRow.querySelector('.fabricPrice').value = data.fabricPrice;
        lastRow.querySelector('.fabricLength').value = data.fabricLength;
        lastRow.querySelector('.quantity').value = data.quantity;
        lastRow.querySelector('.prepaid').value = data.prepaid;
        lastRow.querySelector('.postpay').value = data.postpay;
        calculateRow(lastRow);
    });
}

// ربط حفظ البيانات مع التعديلات
document.querySelector('#tableBody').addEventListener('input', saveData);

// تحميل البيانات عند فتح الصفحة
window.addEventListener('load', loadData);
