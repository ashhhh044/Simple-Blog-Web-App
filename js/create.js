const form = document.querySelector("form");
const postTitle = document.getElementById("title");
const postAuthor = document.getElementById("author");
const postContent = document.getElementById("content");

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const title = postTitle.value.trim();
    const author = postAuthor.value.trim();
    const content = postContent.value.trim();

    if (!title || !content) {
        alert("Title and content are required.");
        return;
    }  

    console.log(author, title, content);

    const post = {
        id: Date.now(),
        title,
        author,
        content,
        createdAt: new Date().toLocaleString(),
    }
    console.log(post);

    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    console.log(posts);

    posts.push(post);

    localStorage.setItem("posts", JSON.stringify(posts));

    form.reset();

    window.location.href = "index.html";

})

