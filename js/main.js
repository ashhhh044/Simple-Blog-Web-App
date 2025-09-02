const postId = new URLSearchParams(window.location.search).get("id");
console.log(postId);

document.getElementById("create-btn").addEventListener("click", () => {
    window.location.href = "create_blog.html";
});

const container = document.getElementById("post");
const posts = JSON.parse(localStorage.getItem("posts") || "[]");
console.log(posts);

const getContentPreview = content => {
    const sentences = content.match(/[^.!?]+[.!?]/g);
    return sentences ? sentences.slice(0, 2).join(" ") : content;
}

container.innerHTML = "";

posts.forEach(post => {
    const card = document.createElement("div");
    card.className = "container";
    card.innerHTML = `
        <div id="post-content">
            <h2>${post.title}</h2>
            <div id="post-detail">
                <p>${post.author}</p>
                <p>${post.createdAt}</p>
            </div>
            <p>${getContentPreview(post.content)}</p>
        </div>
        <button class="read-btn" data-id="${post.id}">Read More</button>
    `;
    container.appendChild(card);
});

document.querySelectorAll(".read-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = `view.html?id=${btn.dataset.id}`;
    });
});
