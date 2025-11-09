fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(users =>{
    const container = document.getElementById('users-container');
    users.forEach(user =>{
        const userDiv = document.createElement('div');
        userDiv.classList.add('user-card');
        userDiv.innerHTML =`
          <p>ID:${user.id}</p>
          <p>Name: ${user.name}</p>
          <a class="btn" href="/task-2/user-details/user-details.html?id=${user.id}">View Details</a>`;
        container.appendChild(userDiv)
    });
});
