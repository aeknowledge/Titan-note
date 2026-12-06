
const notesContainer = document.getElementById("notesContainer");
const editorScreen = document.getElementById("editorScreen");

const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");

const newNoteBtn = document.getElementById("newNoteBtn");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const backBtn = document.getElementById("backBtn");

const searchInput = document.getElementById("search");
const noteCount = document.getElementById("noteCount");
const themeBtn = document.getElementById("themeBtn");
const sortNotes = document.getElementById("sortNotes");

let notes = [];

try {
    const savedNotes = JSON.parse(
        localStorage.getItem("titanNotes") || "[]"
    );

    notes = Array.isArray(savedNotes) ? savedNotes : [];
} catch (error) {
    notes = [];
}

let currentNoteId = null;
let isNewNote = false;


// SAVE NOTES TO LOCAL STORAGE

function saveToStorage() {
    localStorage.setItem(
        "titanNotes",
        JSON.stringify(notes)
    );
}


// DISPLAY NOTE TITLES ONLY

function displayNotes(searchText = "") {

    notesContainer.innerHTML = "";

    const query = searchText.toLowerCase().trim();

    let filteredNotes = notes.filter(note => {
        const title = (note.title || "").toLowerCase();
        const content = (note.content || "").toLowerCase();

        return title.includes(query) || content.includes(query);
    });

    const sort = sortNotes.value;

    if (sort === "newest") {
        filteredNotes.sort((a, b) => b.id - a.id);
    }

    if (sort === "oldest") {
        filteredNotes.sort((a, b) => a.id - b.id);
    }

    if (sort === "az") {
        filteredNotes.sort((a, b) =>
            (a.title || "").localeCompare(b.title || "")
        );
    }

    noteCount.textContent = notes.length;

    if (filteredNotes.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-state";

        const star = document.createElement("div");
        star.className = "empty-star";
        star.textContent = "✦";

        const heading = document.createElement("h3");
        heading.textContent = query
            ? "No matching notes"
            : "Your space is waiting.";

        const paragraph = document.createElement("p");
        paragraph.textContent = query
            ? "Try another search."
            : "Create your first note and let your ideas take shape.";

        empty.append(star, heading, paragraph);
        notesContainer.appendChild(empty);

        return;
    }

    filteredNotes.forEach(note => {

        const card = document.createElement("div");
        card.className = "note-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");

        const heading = document.createElement("h3");
        heading.textContent = note.title || "Untitled note";

        const arrow = document.createElement("span");
        arrow.className = "note-arrow";
        arrow.textContent = "›";

        card.append(heading, arrow);

        card.addEventListener("click", () => {
            openNote(note.id);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openNote(note.id);
            }
        });

        notesContainer.appendChild(card);
    });
}


// OPEN FULL SCREEN EDITOR

function showEditor() {
    editorScreen.classList.add("active");
    editorScreen.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}


// CLOSE FULL SCREEN EDITOR

function hideEditor() {
    editorScreen.classList.remove("active");
    editorScreen.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
    currentNoteId = null;
    isNewNote = false;

    displayNotes(searchInput.value);
}


// CREATE NEW NOTE

newNoteBtn.addEventListener("click", () => {

    currentNoteId = null;
    isNewNote = true;

    titleInput.value = "";
    contentInput.value = "";

    document.getElementById("saveStatus").textContent =
        "New note";

    updateWordCount();
    showEditor();

    setTimeout(() => titleInput.focus(), 100);
});


// OPEN EXISTING NOTE

function openNote(id) {

    const note = notes.find(note => note.id === id);

    if (!note) return;

    currentNoteId = id;
    isNewNote = false;

    titleInput.value = note.title || "";
    contentInput.value = note.content || "";

    document.getElementById("saveStatus").textContent =
        "Your saved note";

    updateWordCount();
    showEditor();
}


// SAVE OR UPDATE NOTE

saveBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title && !content) {
        alert("Please write something before saving.");
        titleInput.focus();
        return;
    }

    const finalTitle = title || "Untitled note";

    if (currentNoteId !== null) {

        const note = notes.find(
            note => note.id === currentNoteId
        );

        if (note) {
            note.title = finalTitle;
            note.content = content;
        }

    } else {

        const newNote = {
            id: Date.now(),
            title: finalTitle,
            content: content
        };

        notes.unshift(newNote);
    }

    saveToStorage();

    hideEditor();
});


// DELETE NOTE

deleteBtn.addEventListener("click", () => {

    if (currentNoteId === null) {
        hideEditor();
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    notes = notes.filter(
        note => note.id !== currentNoteId
    );

    saveToStorage();
    hideEditor();
});


// BACK BUTTON

backBtn.addEventListener("click", () => {

    const hasText =
        titleInput.value.trim() ||
        contentInput.value.trim();

    if (hasText) {
        const leave = confirm(
            "Leave without saving your changes?"
        );

        if (!leave) return;
    }

    hideEditor();
});


// WORD COUNT

function updateWordCount() {

    const text = contentInput.value.trim();

    const words = text
        ? text.split(/\s+/).length
        : 0;

    document.getElementById("wordCount").textContent =
        words + (words === 1 ? " word" : " words");
}

contentInput.addEventListener("input", updateWordCount);


// SEARCH

searchInput.addEventListener("input", () => {
    displayNotes(searchInput.value);
});


// SORT NOTES

sortNotes.addEventListener("change", () => {
    displayNotes(searchInput.value);
});


// LIGHT AND DARK MODE

function applyTheme(theme) {

    document.body.classList.toggle(
        "dark",
        theme === "dark"
    );

    themeBtn.textContent =
        theme === "dark" ? "🌙" : "✨";

    themeBtn.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

    document.querySelector('meta[name="theme-color"]')
        .setAttribute(
            "content",
            theme === "dark" ? "#0c1220" : "#f4f6fb"
        );

    localStorage.setItem("titanTheme", theme);
}

const savedTheme = localStorage.getItem("titanTheme");

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeBtn.addEventListener("click", () => {

    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    applyTheme(newTheme);
});


// KEYBOARD SHORTCUT

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        editorScreen.classList.contains("active")) {

        backBtn.click();
    }
});


// LOAD NOTES

displayNotes();
