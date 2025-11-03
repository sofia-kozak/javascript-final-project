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

