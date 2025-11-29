// Function to get user ID from URL
function getUserIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Function to get user data
async function getUser(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!response.ok) {
            throw new Error('User not found');
        }
        return await response.json();
    } catch (error) {
        console.error('Error getting user:', error);
        return null;
    }
}

// Function to display user details
function displayUserDetails(user) {
    const container = document.getElementById('user-details-container');

    container.innerHTML = `
        <div class="user-details-card">
            <h2>User Information</h2>
            
            <div class="detail-group">
                <span class="label">ID:</span> ${user.id}
            </div>
            <div class="detail-group">
                <span class="label">Name:</span> ${user.name}
            </div>
            <div class="detail-group">
                <span class="label">Username:</span> ${user.username}
            </div>
            <div class="detail-group">
                <span class="label">Email:</span> ${user.email}
            </div>
            <div class="detail-group">
                <span class="label">Phone:</span> ${user.phone}
            </div>
            <div class="detail-group">
                <span class="label">Website:</span> ${user.website}
            </div>
            
            <div class="address-section">
                <h3>Address</h3>
                <div class="detail-group">
                    <span class="label">Street:</span> ${user.address.street}
                </div>
                <div class="detail-group">
                    <span class="label">Suite:</span> ${user.address.suite}
                </div>
                <div class="detail-group">
                    <span class="label">City:</span> ${user.address.city}
                </div>
                <div class="detail-group">
                    <span class="label">Zipcode:</span> ${user.address.zipcode}
                </div>
                <div class="detail-group">
                    <span class="label">Geo:</span> ${user.address.geo.lat}, ${user.address.geo.lng}
                </div>
            </div>
            
            <div class="company-section">
                <h3>Company</h3>
                <div class="detail-group">
                    <span class="label">Name:</span> ${user.company.name}
                </div>
                <div class="detail-group">
                    <span class="label">Catchphrase:</span> "${user.company.catchPhrase}"
                </div>
                <div class="detail-group">
                    <span class="label">Business:</span> ${user.company.bs}
                </div>
            </div>
            
            <button class="show-posts-btn" onclick="showUserPosts(${user.id})">
                Post of current user
            </button>
        </div>
    `;
}

// Function to get user posts
async function getUserPosts(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`);
        if (!response.ok) {
            throw new Error('Posts not found');
        }
        return await response.json();
    } catch (error) {
        console.error('Error getting posts:', error);
        return [];
    }
}

// Function to display user posts - 5 PER ROW
function displayUserPosts(posts) {
    const postsContainer = document.getElementById('posts-list');
    const postsSection = document.getElementById('user-posts-container');

    // Clear container and add grid class
    postsContainer.innerHTML = '';
    postsContainer.className = 'posts-grid'; // Add grid class for 5 per row

    if (posts.length === 0) {
        postsContainer.innerHTML = '<div class="no-comments">No posts found</div>';
        postsSection.style.display = 'block';
        return;
    }

    posts.forEach(post => {
        const postBlock = document.createElement('div');
        postBlock.className = 'post-block';
        postBlock.innerHTML = `
            <h4>${post.title}</h4>
            <a href="post-details.html?id=${post.id}" class="post-link">
                View Post Details
            </a>
        `;
        postsContainer.appendChild(postBlock);
    });

    // Show the posts section
    postsSection.style.display = 'block';
}

// Function to show posts (called when button is clicked)
async function showUserPosts(userId) {
    const posts = await getUserPosts(userId);
    displayUserPosts(posts);

    // Hide the button after click
    document.querySelector('.show-posts-btn').style.display = 'none';
}

// Main function
async function initUserDetails() {
    const userId = getUserIdFromURL();

    if (!userId) {
        alert('User not found!');
        window.location.href = 'index.html';
        return;
    }

    const user = await getUser(userId);

    if (user) {
        displayUserDetails(user);
    } else {
        alert('User not found!');
        window.location.href = 'index.html';
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', initUserDetails);