
/* =================================
   TITAN NOTE 2.0
   APP ENGINE
================================= */

const notesContainer = document.getElementById("notesContainer");
const editor = document.getElementById("editor");

const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");
const categoryInput = document.getElementById("noteCategory");

const newNoteBtn = document.getElementById("newNoteBtn");
const emptyCreateBtn = document.getElementById("emptyCreateBtn");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const closeBtn = document.getElementById("closeBtn");
const pinBtn = document.getElementById("pinBtn");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const themeBtn = document.getElementById("themeBtn");
const noteCount = document.getElementById("noteCount");
const emptyState = document.getElementById("emptyState");

let notes = [];

try {
    const savedNotes = JSON.parse(
        localStorage.getItem("titanNotes") || "[]"
    );

    notes = Array.isArray(savedNotes) ? savedNotes : [];
} catch (error) {
    console.error("Could not load notes:", error);
}

let currentNoteId = null;
let currentPinned = false;


// Make old notes compatible with the new version
notes = notes.map(note => ({
    ...note,
    title: note.title || "",
    content: note.content || "",
    category: note.category || "Personal",
    pinned: Boolean(note.pinned)
}));


// =================================
// STORAGE
// =================================

function saveToStorage() {
    try {
        localStorage.setItem(
            "titanNotes",
            JSON.stringify(notes)
        );
        return true;
    } catch (error) {
        alert("Unable to save. Your device storage may be full.");
        console.error(error);
        return false;
    }
}


// =================================
// THEME SWITCH
// =================================

function applyTheme(theme) {
    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    // Light mode shows a star.
    // Dark mode shows a moon.
    themeBtn.textContent = isLight ? "✨" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

    themeBtn.title = isLight ? "Switch to dark mode" : "Switch to light mode";

    document.querySelector('meta[name="theme-color"]')
        .setAttribute(
            "content",
            isLight ? "#f5f6fa" : "#0b1220"
        );

    localStorage.setItem("titanTheme", theme);
}


// Load previously selected theme
const savedTheme = localStorage.getItem("titanTheme") || "dark";

applyTheme(savedTheme);


// Switch between light and dark
themeBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-mode")
        ? "dark"
        : "light";

    applyTheme(nextTheme);
});


// =================================
// EDITOR
// =================================

function openEditor() {
    editor.classList.add("open");
    editor.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    setTimeout(() => titleInput.focus(), 100);
}

function closeEditor() {
    editor.classList.remove("open");
    editor.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}


// =================================
// PIN BUTTON
// =================================

function updatePinButton() {
    pinBtn.textContent = currentPinned
        ? "★ Pinned note"
        : "☆ Pin this note";

    pinBtn.classList.toggle("active", currentPinned);
}

pinBtn.addEventListener("click", () => {
    currentPinned = !currentPinned;
    updatePinButton();
});


// =================================
// CREATE NEW NOTE
// =================================

function createNewNote() {
    currentNoteId = null;
    currentPinned = false;

    titleInput.value = "";
    contentInput.value = "";
    categoryInput.value = "Personal";

    updatePinButton();
    deleteBtn.style.display = "none";

    openEditor();
}

newNoteBtn.addEventListener("click", createNewNote);
emptyCreateBtn.addEventListener("click", createNewNote);


// =================================
// OPEN EXISTING NOTE
// =================================

function openNote(id) {
    const note = notes.find(item => item.id === id);

    if (!note) return;

    currentNoteId = id;
    currentPinned = Boolean(note.pinned);

    titleInput.value = note.title;
    contentInput.value = note.content;
    categoryInput.value = note.category || "Personal";

    updatePinButton();

    deleteBtn.style.display = "block";

    openEditor();
}


// =================================
// SAVE NOTE
// =================================

saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title && !content) {
        alert("Please write something first!");
        return;
    }

    if (currentNoteId !== null) {
        const note = notes.find(
            item => item.id === currentNoteId
        );

        if (note) {
            note.title = title;
            note.content = content;
            note.category = categoryInput.value;
            note.pinned = currentPinned;
            note.updatedAt = new Date().toISOString();
        }

    } else {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            category: categoryInput.value,
            pinned: currentPinned,
            createdAt: new Date().toISOString()
        };

        notes.unshift(newNote);
    }

    if (saveToStorage()) {
        displayNotes();
        closeEditor();
    }
});


// =================================
// DELETE NOTE
// =================================

deleteBtn.addEventListener("click", () => {
    if (currentNoteId === null) return;

    const confirmed = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    notes = notes.filter(
        note => note.id !== currentNoteId
    );

    if (saveToStorage()) {
        displayNotes();
        closeEditor();
    }
});


// =================================
// CLOSE EDITOR
// =================================

closeBtn.addEventListener("click", closeEditor);

// Close editor when tapping outside the panel
editor.addEventListener("click", event => {
    if (event.target === editor) {
        closeEditor();
    }
});

// Escape key closes editor
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && editor.classList.contains("open")) {
        closeEditor();
    }
});


// =================================
// DISPLAY NOTES
// =================================

function displayNotes(searchText = "") {
    notesContainer.innerHTML = "";

    const query = searchText.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredNotes = notes.filter(note => {
        const matchesSearch =
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query);

        const matchesCategory =
            selectedCategory === "All" ||
            note.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Pinned notes appear first
    filteredNotes.sort((a, b) =>
        Number(b.pinned) - Number(a.pinned)
    );

    noteCount.textContent = notes.length;

    emptyState.style.display =
        filteredNotes.length === 0 ? "block" : "none";

    if (filteredNotes.length === 0) {
        emptyState.querySelector("h3").textContent =
            notes.length === 0
                ? "Your space is waiting."
                : "No notes found.";

        emptyState.querySelector("p").textContent =
            notes.length === 0
                ? "Create your first note and let your ideas take shape."
                : "Try another search or category.";
    }

    filteredNotes.forEach(note => {
        const card = document.createElement("article");
        card.className = "note-card";

        const meta = document.createElement("div");
        meta.className = "note-meta";

        const tag = document.createElement("span");
        tag.className = "category-tag";
        tag.textContent = note.category || "Personal";

        const pin = document.createElement("span");
        pin.className = "pin-indicator";
        pin.textContent = note.pinned ? "★" : "";

        meta.append(tag, pin);

        const heading = document.createElement("h3");
        heading.textContent = note.title || "Untitled Note";

        const paragraph = document.createElement("p");
        paragraph.textContent = note.content || "No additional text.";

        card.append(meta, heading, paragraph);

        card.addEventListener("click", () => {
            openNote(note.id);
        });

        notesContainer.appendChild(card);
    });
}


// =================================
// SEARCH AND FILTER
// =================================

searchInput.addEventListener("input", () => {
    displayNotes(searchInput.value);
});

categoryFilter.addEventListener("change", () => {
    displayNotes(searchInput.value);
});


// =================================
// START APP
// =================================

displayNotes();
