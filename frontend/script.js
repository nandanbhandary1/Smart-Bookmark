const API_URL = "http://127.0.0.1:8000/api/bookmarks/";

const form = document.getElementById("bookmarkForm");
const list = document.getElementById("bookmarkList");

// Load all bookmarks
function loadBookmarks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(bookmark => {
                list.innerHTML += `
                    <li>
                        <a href="${bookmark.url}" target="_blank">
                            ${bookmark.title}
                        </a>
                        <button onclick="deleteBookmark(${bookmark.id})">Delete</button>
                    </li>
                `;
            });
        });
}

// Add Bookmark
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const url = document.getElementById("url").value;

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, url })
    })
    .then(() => {
        form.reset();
        loadBookmarks();
    });
});

// Delete Bookmark
function deleteBookmark(id) {
    fetch(API_URL + id + "/", {
        method: "DELETE"
    })
    .then(() => loadBookmarks());
}

loadBookmarks();