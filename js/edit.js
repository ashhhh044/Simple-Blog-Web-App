const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");

if(!postId){
    alert("No Post Specified");
    window.location.href = "index.html";
}

const posts = JSON.parse(localStorage.getItem("posts")) || [];
const post = posts.find(p => p.id === parseInt(postId));

if (!post) {
    alert("Post Not Found");
    window.location.href = "index.html";
}

document.getElementById('title').value = post.title;
document.getElementById('author').value = post.author || "";
document.getElementById('content').value = post.content;

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const updatedTitle = document.getElementById('title').value.trim();
    const updatedAuthor = document.getElementById('author').value.trim();
    const updatedContent = document.getElementById('content').value.trim();

    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const index = posts.findIndex(p => p.id === post.id);

    if (index !== -1) {
        posts[index].title = updatedTitle;
        posts[index].author = updatedAuthor;
        posts[index].content = updatedContent;
        posts[index].updatedAt = new Date().toLocaleString();
    }

    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.removeItem("editPost"); 
    window.location.href = "view.html?id=" + post.id; 
});
