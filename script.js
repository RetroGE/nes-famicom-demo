fetch('nes_famicom_demo.csv')
    .then(response => response.text())
    .then(data => {
        const rows = data.split('\n').slice(1);
        const tableBody = document.querySelector('#gamesTable tbody');
        rows.forEach(row => {
            if (row.trim() !== '') {
                const cols = row.split(',');
                const tr = document.createElement('tr');
                cols.forEach(col => {
                    const td = document.createElement('td');
                    td.textContent = col;
                    tr.appendChild(td);
                });
                tableBody.appendChild(tr);
            }
        });
    });

function searchTable() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#gamesTable tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(input) ? '' : 'none';
    });
}

function sortTable(colIndex) {
    const table = document.getElementById('gamesTable');
    let switching = true;
    let dir = 'asc';
    let switchCount = 0;

    while (switching) {
        switching = false;
        const rows = table.rows;
        for (let i = 1; i < rows.length - 1; i++) {
            let shouldSwitch = false;
            const x = rows[i].getElementsByTagName('TD')[colIndex];
            const y = rows[i + 1].getElementsByTagName('TD')[colIndex];
            if (dir === 'asc' && x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                shouldSwitch = true;
            } else if (dir === 'desc' && x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
                shouldSwitch = true;
            }
            if (shouldSwitch) {
                rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
                switching = true;
                switchCount++;
                break;
            }
        }
        if (switchCount === 0 && dir === 'asc') {
            dir = 'desc';
            switching = true;
        }
    }
}