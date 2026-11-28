
const notesContainer = document.getElementById("notesContainer");
const editor = document.getElementById("editor");

const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");

const newNoteBtn = document.getElementById("newNoteBtn");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const closeBtn = document.getElementById("closeBtn");
const searchInput = document.getElementById("search");

let notes = JSON.parse(localStorage.getItem("titanNotes")) || [];

let currentNoteId = null;


// Save notes to the browser
function saveToStorage() {
    localStorage.setItem(
        "titanNotes",
        JSON.stringify(notes)
    );
}


// Display all notes
function displayNotes(searchText = "") {
    notesContainer.innerHTML = "";

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.content.toLowerCase().includes(searchText.toLowerCase())
    );

    filteredNotes.forEach(note => {
        const card = document.createElement("div");
        card.className = "note-card";

        const heading = document.createElement("h3");
        heading.textContent = note.title || "Untitled Note";

        const paragraph = document.createElement("p");
        paragraph.textContent = note.content;

        card.append(heading, paragraph);

        card.addEventListener("click", () => {
            openNote(note.id);
        });

        notesContainer.appendChild(card);
    });
}


// Create a new note
newNoteBtn.addEventListener("click", () => {
    currentNoteId = null;

    titleInput.value = "";
    contentInput.value = "";

    editor.style.display = "block";
    titleInput.focus();
});


// Open an existing note
function openNote(id) {
    const note = notes.find(note => note.id === id);

    if (!note) return;

    currentNoteId = id;

    titleInput.value = note.title;
    contentInput.value = note.content;

    editor.style.display = "block";
}


// Save or update a note
saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title && !content) {
        alert("Please write something first!");
        return;
    }

    if (currentNoteId !== null) {
        const note = notes.find(
            note => note.id === currentNoteId
        );

        if (note) {
            note.title = title;
            note.content = content;
        }
    } else {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content
        };

        notes.unshift(newNote);
    }

    saveToStorage();
    displayNotes();

    editor.style.display = "none";
});


// Delete a note
deleteBtn.addEventListener("click", () => {
    if (currentNoteId === null) {
        editor.style.display = "none";
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    notes = notes.filter(
        note => note.id !== currentNoteId
    );

    saveToStorage();
    displayNotes();

    editor.style.display = "none";
});


// Close the editor
closeBtn.addEventListener("click", () => {
    editor.style.display = "none";
});


// Search notes
searchInput.addEventListener("input", () => {
    displayNotes(searchInput.value);
});


// Display saved notes when the app starts
displayNotes();
