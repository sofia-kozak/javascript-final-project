const pairs = [];
const pairInput = document.getElementById('pairInput');
const pairList = document.getElementById('pairList');
const addBtn = document.getElementById('addBtn');
const sortByNameBtn = document.getElementById('sortByName');
const sortByValueBtn = document.getElementById('sortByValue');
const deleteBtn = document.getElementById('deleteBtn');

//adding event listeners
addBtn.addEventListener('click', addPair);
sortByNameBtn.addEventListener('click', () => sortBy('name'));
sortByValueBtn.addEventListener('click', () => sortBy('value'));
deleteBtn.addEventListener('click', deleteSelected);
pairInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addPair();
});

// Adds a new Name=Value pair to the list
function addPair() {
    const text = pairInput.value.trim();
    const match = text.match(/^([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)$/);

    if (!match) {
        alert('Invalid format! Use Name=Value (letters/numbers only).');
        return;
    }
    pairs.push({name: match[1], value: match[2]});
    pairInput.value = '';
    renderList();
}

// Builds the visual list (ul/li) from the pairs array
function renderList() {
    pairList.innerHTML = '';
    pairs.forEach((p, i) => {
        const li = document.createElement('li');
        li.textContent = `${p.name}=${p.value}`;
        li.dataset.pair = `${p.name}=${p.value}`;
        li.title = `${p.name}=${p.value}`;
        li.addEventListener('click', () => toggleSelect(li));
        pairList.appendChild(li);
    });
}

// Toggles the selection of a list item when clicked
function toggleSelect(li) {
    li.classList.toggle('selected'); // тепер кожен клік просто перемикає стан
}

// Sorts the pairs array by either 'name' or 'value'
function sortBy(field) {
    pairs.sort((a, b) => a[field].localeCompare(b[field]));
    renderList();
}

// Deletes all selected pairs from the list
function deleteSelected() {
    const selectedPairs = Array.from(document.querySelectorAll('#pairList li.selected'))
        .map(li => li.dataset.pair);
    for (let i = pairs.length - 1; i >= 0; i--) {
        const currentPair = `${pairs[i].name}=${pairs[i].value}`;
        if (selectedPairs.includes(currentPair)) pairs.splice(i, 1);
    }
    renderList();
}
