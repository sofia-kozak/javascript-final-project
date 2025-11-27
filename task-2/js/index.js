// To get data from API
async function getUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        return users;
    } catch (error) {
        console.error('Error getting users:', error);
        return[];
    }
}
// To display users
function displayUsers(users) {
    const userContainer = document.getElementById('users-container');
    users.forEach(user => {
        const userBlock = document.createElement('div');
        userBlock.className = 'user-block'
        userBlock.innerHTML = `
           <h3>${user.name}</h3>
           <p>ID: ${user.id}</p>
            <a href="user-details.html?id=${user.id}" class="details-btn">
                View Details
            </a>
        `;
        userContainer.appendChild(userBlock);
    });
}
//Main function that runs when code loads
async function init() {
    const users = await getUsers();
    displayUsers(users);
}

// Run the code when the page fully loads
document.addEventListener('DOMContentLoaded', init);