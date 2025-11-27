// Function to get post ID from URL
function getPostIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Function to get post data
async function getPost(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!response.ok) {
            throw new Error('Post not found');
        }
        return await response.json();
    } catch (error) {
        console.error('Error getting post:', error);
        return null;
    }
}

// Function to get post comments
async function getPostComments(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
        if (!response.ok) {
            throw new Error('Comments not found');
        }
        return await response.json();
    } catch (error) {
        console.error('Error getting comments:', error);
        return [];
    }
}

// Function to display ALL post details
function displayPostDetails(post) {
    const container = document.getElementById('post-details-container');

    container.innerHTML = `
        <div class="post-details-card">
            <h2>Post Information</h2>
            
            <div class="detail-group">
                <span class="label">User ID:</span> ${post.userId}
            </div>
            <div class="detail-group">
                <span class="label">Post ID:</span> ${post.id}
            </div>
            <div class="detail-group">
                <span class="label">Title:</span> ${post.title}
            </div>
            
            <div class="post-content">
                <h3>Content</h3>
                <p>${post.body}</p>
            </div>
        </div>
    `;
}

// Function to display ALL comments with ALL information - 4 PER ROW
function displayPostComments(comments) {
    const commentsContainer = document.getElementById('comments-list');

    // Clear container and add grid class
    commentsContainer.innerHTML = '';
    commentsContainer.className = 'comments-grid';

    if (comments.length === 0) {
        commentsContainer.innerHTML = '<div class="no-comments">No comments found</div>';
        return;
    }

    comments.forEach(comment => {
        const commentBlock = document.createElement('div');
        commentBlock.className = 'comment-block';
        commentBlock.innerHTML = `
            <div class="comment-header">
                <span class="comment-post-id">Post ID: ${comment.postId}</span>
                <span class="comment-id">ID: ${comment.id}</span>
            </div>
            <div class="detail-group">
                <span class="label">Name:</span> ${comment.name}
            </div>
            <div class="detail-group">
                <span class="label">Email:</span> ${comment.email}
            </div>
            <div class="comment-body-text">${comment.body}</div>
        `;
        commentsContainer.appendChild(commentBlock);
    });
}

// Main function
async function initPostDetails() {
    const postId = getPostIdFromURL();

    if (!postId) {
        alert('Post not found!');
        window.location.href = 'index.html';
        return;
    }

    const post = await getPost(postId);

    if (post) {
        displayPostDetails(post);

        // Load comments for this post
        const comments = await getPostComments(postId);
        displayPostComments(comments);
    } else {
        alert('Post not found!');
        window.location.href = 'index.html';
    }
}

// Run when page loads
document.addEventListener('DOMContentLoaded', initPostDetails);