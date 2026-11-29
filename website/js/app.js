const PAGE_SIZE = 24;

let ALL_POSTS = [];
let CURRENT_POSTS = [];
let SHOWN = 0;

function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

async function loadPosts() {
    const container = document.getElementById("postsContainer");

    try {
        const response = await fetch("data/posts.json");
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        ALL_POSTS = await response.json();
        renderPosts(ALL_POSTS);
    } catch (error) {
        container.textContent = "Could not load articles. Please try again later.";
        console.error(error);
    }
}

function buildCard(post) {
    const card = document.createElement("div");
    card.className = "post-card";

    const tags = String(post.keywords ?? "")
        .split(",")
        .map(tag => tag.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map(tag => `<span class="tag">${escapeHTML(tag)}</span>`)
        .join("");

    card.innerHTML = `
        <h2 class="post-title">${escapeHTML(post.title)}</h2>
        <p class="post-desc">${escapeHTML(post.description)}</p>
        <div class="meta">
            <span>${escapeHTML(post.source)}</span>
            <span>${escapeHTML(post.author)}</span>
        </div>
        <div class="tags">${tags}</div>
    `;

    return card;
}

function updateLoadMore() {
    const button = document.getElementById("loadMore");
    if (!button) return;

    const remaining = CURRENT_POSTS.length - SHOWN;
    button.hidden = remaining <= 0;
    button.textContent = `Load more (${remaining} remaining)`;
}

function showNextPage() {
    const container = document.getElementById("postsContainer");
    const fragment = document.createDocumentFragment();

    CURRENT_POSTS
        .slice(SHOWN, SHOWN + PAGE_SIZE)
        .forEach(post => fragment.appendChild(buildCard(post)));

    container.appendChild(fragment);
    SHOWN = Math.min(SHOWN + PAGE_SIZE, CURRENT_POSTS.length);
    updateLoadMore();
}

function renderPosts(posts) {
    const container = document.getElementById("postsContainer");

    CURRENT_POSTS = posts;
    SHOWN = 0;
    container.innerHTML = "";

    if (!posts.length) {
        container.textContent = "No articles found.";
        updateLoadMore();
        return;
    }

    showNextPage();
}

document.addEventListener("click", event => {
    if (event.target.id === "loadMore") {
        showNextPage();
    }
});

loadPosts();
