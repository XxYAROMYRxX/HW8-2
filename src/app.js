import { nanoid } from "nanoid";

const formEL = document.querySelector(".form");
const listEl = document.querySelector(".list");

const BOOKMARK_KEY = "userBookmark";
const bookmarks = JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || [];

let editId = null;

renderData(bookmarks);

function renderData(array) {
    const item = array.map(({ id, url }) => {
        return `<li class="item" id="${id}">
                <a class="link" href="${url}" target="_blank">${url}</a>
                <button type="button" class="edit" data-action="edit">Edit</button>
                <button type="button" class="delete" data-action="delete">Delete</button>
            </li>`;
    }).join("");

    listEl.insertAdjacentHTML("beforeend", item);
}

formEL.addEventListener("submit", (event) => {
    event.preventDefault();

    if (event.currentTarget.elements.url.value === "") {
        alert("Введіть коректний URL");
        return;
    }

    const data = {
        id: nanoid(),
        url: event.currentTarget.elements.url.value
    };
    if (editId) {
        const index = bookmarks.findIndex(({ id }) => id === editId);

        bookmarks[index].url = data.url;

        editId = null;
    } else {
        bookmarks.push(data);
    }

    savedStorage(bookmarks);
    listEl.innerHTML = "";
    renderData(bookmarks);
    event.currentTarget.reset();
});

listEl.addEventListener("click", (event) => {
    if (event.target.nodeName !== "BUTTON") {
        return;
    }


    const li = event.target.closest("li");
    const id = li.id;
    const action = event.target.dataset.action;

    if (action === "delete") {
        const index = bookmarks.findIndex(({ id }) => id === li.id);
        bookmarks.splice(index, 1);
        savedStorage(bookmarks);
        listEl.innerHTML = "";
        renderData(bookmarks);
    }
    if (action === "edit") {
        editId = id;
        formEL.elements.url.value = li.querySelector("a").textContent;
    }
});



function savedStorage(data) {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(data));
}