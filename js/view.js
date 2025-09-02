const postId = new URLSearchParams(window.location.search).get("id");

if (!postId) {
    alert("No Post Specified");
    window.location.href = "index.html";
}

const posts = JSON.parse(localStorage.getItem("posts") || "[]");
const post = posts.find(p => p.id === parseInt(postId));

if (!post) {
    alert("Post Not Found");
    window.location.href = "index.html";
}

document.getElementById('title').textContent = post.title;
document.getElementById('author').textContent = post.author || "Unknown";
document.getElementById('createdAt').textContent = post.createdAt;
document.getElementById('updatedAt').textContent = post.updatedAt || "Not updated";
document.getElementById('content').textContent = post.content;

document.getElementById("edit-btn").addEventListener("click", () => {
    localStorage.setItem("editPost", JSON.stringify(post));
    // window.location.href = `edit_blog.html?id=${postId}`;
    window.location.href = "edit_blog.html?id=" + post.id;
});

document.getElementById("delete-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to delete this post?")) {
        localStorage.setItem(
            "posts",
            JSON.stringify(posts.filter(p => p.id !== post.id))
        );
        window.location.href = "index.html";
    }
});
