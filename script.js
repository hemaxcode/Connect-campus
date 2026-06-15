const postForm = document.getElementById('postForm');
const postsContainer = document.getElementById('postsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
let currentFilter = 'All';
// Load saved posts from the browser's memory
function getPosts() {
 const data = localStorage.getItem('campusConnectPosts');
 return data ? JSON.parse(data) : [];
}
// Save posts back to the browser's memory
function savePosts(posts) {
 localStorage.setItem('campusConnectPosts', JSON.stringify(posts));
}
// Draw all the posts on the screen
function renderPosts() {
 const posts = getPosts();
 const filtered = currentFilter === 'All'
 ? posts
 : posts.filter(p => p.type === currentFilter);
 postsContainer.innerHTML = '';
 filtered.sort((a, b) => b.timestamp - a.timestamp).forEach(post => {
 const col = document.createElement('div');
 col.className = 'col-md-6';
 col.innerHTML = `
 <div class="card post-card ${post.type} shadow-sm">
 <div class="card-body">
 <h5>${post.title}
 <span class="badge badge-${post.type}">${post.type}</span>
 </h5>
 <p>${post.description}</p>
 <small class="post-meta">By ${post.name}</small>
 <i class="fa-solid fa-trash delete-btn text-danger float-end"
 data-id="${post.id}"></i>
 </div>
 </div>`;
 postsContainer.appendChild(col);
 });
 // Make the trash icons work
 document.querySelectorAll('.delete-btn').forEach(icon => {
 icon.addEventListener('click', e => {
 const id = Number(e.target.dataset.id);
 savePosts(getPosts().filter(p => p.id !== id));
 renderPosts();
 });
 });
}
// When the form is submitted, save the new post
postForm.addEventListener('submit', function (e) {
 e.preventDefault(); // stops the page from refreshing
 const newPost = {
 id: Date.now(),
 type: document.getElementById('postType').value,
 title: document.getElementById('postTitle').value,
 description: document.getElementById('postDesc').value,
 name: document.getElementById('postName').value,
 timestamp: Date.now()
 };
 const posts = getPosts();
 posts.push(newPost);
 savePosts(posts);
 postForm.reset();
 renderPosts();
});
// When a filter button is clicked, show only that type
filterButtons.forEach(btn => {
 btn.addEventListener('click', () => {
 filterButtons.forEach(b => b.classList.remove('active'));
 btn.classList.add('active');
 currentFilter = btn.dataset.filter;
 renderPosts();
 });
});
// Show posts as soon as the page loads
renderPosts();