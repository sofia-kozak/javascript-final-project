//Getting user ID from URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');

// Fetch and display user info
fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(response => response.json())
    .then(user => {
        const detailsDiv = document.getElementById('user-details');
        detailsDiv.innerHTML = `
      <h2>${user.name}</h2>
      <p>Username: ${user.username}</p>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone}</p>
      <p>Website: ${user.website}</p>
      <p>Company: ${user.company.name}</p>
      <p>City: ${user.address.city}</p>
      <button id="show-posts" class="btn">Posts of current user</button>
    `;
        // Loading posts when button clicked
        document.getElementById('show-posts').addEventListener('click', () => {
            fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/posts`)
                .then(response => response.json())
                .then(posts => {
                    const postsContainer = document.getElementById('posts-container');
                    postsContainer.innerHTML = '<h3>User Posts:</h3>';
                    posts.forEach(post => {
                        const postDiv = document.createElement('div');
                        postDiv.classList.add('post-card');
                        postDiv.innerHTML = `
                          <p>Title: ${post.title}</p>
                          <a class="btn-small" href="post-details.html?id=${post.id}">View Post</a>`;
                        postsContainer.appendChild(postDiv);
                    });
                });
        });
    });