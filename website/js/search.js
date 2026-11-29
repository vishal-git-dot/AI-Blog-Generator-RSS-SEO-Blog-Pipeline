let searchTimer = null;

document.addEventListener("input", event => {
    if (event.target.id !== "searchInput") {
        return;
    }

    const query = event.target.value.toLowerCase().trim();

    // Debounce so typing stays smooth with thousands of posts
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        const filtered = query
            ? ALL_POSTS.filter(post =>
                String(post.title ?? "").toLowerCase().includes(query) ||
                String(post.description ?? "").toLowerCase().includes(query)
              )
            : ALL_POSTS;

        renderPosts(filtered);
    }, 150);
});
