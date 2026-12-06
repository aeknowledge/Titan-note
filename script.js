
// ==========================================
// TITAN NOTE V3 — MAIN APPLICATION
// ==========================================

// ELEMENTS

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

const shareBtn = document.getElementById("shareBtn");

const uploadPhotoBtn = document.getElementById("uploadPhotoBtn");
const takePhotoBtn = document.getElementById("takePhotoBtn");

const uploadPhotoInput = document.getElementById("uploadPhotoInput");
const takePhotoInput = document.getElementById("takePhotoInput");

const photoPreview = document.getElementById("photoPreview");

const saveStatus = document.getElementById("saveStatus");
const wordCount = document.getElementById("wordCount");

const themeMeta = document.querySelector(
    'meta[name="theme-color"]'
);


// ==========================================
// APP DATA
// ==========================================

let notes = [];
let currentNoteId = null;
let currentPhotos = [];
let originalDraft = "";

try {
    const saved = JSON.parse(
        localStorage.getItem("titanNotes") || "[]"
    );

    notes = Array.isArray(saved) ? saved : [];

} catch (error) {
    notes = [];
}


// ==========================================
// SAVE TO STORAGE
// ==========================================

function saveToStorage() {
    try {
        localStorage.setItem(
            "titanNotes",
            JSON.stringify(notes)
        );

        return true;

    } catch (error) {
        alert("Unable to save. Your browser storage may be full.");
        return false;
    }
}


// ==========================================
// DISPLAY NOTES
// ==========================================

function displayNotes(searchText = "") {

    if (!notesContainer) return;

    notesContainer.innerHTML = "";

    const query = searchText.toLowerCase().trim();

    let filtered = notes.filter(note => {

        const title = (note.title || "").toLowerCase();
        const content = (note.content || "").toLowerCase();

        return title.includes(query) || content.includes(query);
    });

    const sort = sortNotes ? sortNotes.value : "newest";

    if (sort === "newest") {
        filtered.sort((a, b) => Number(b.id) - Number(a.id));

    } else if (sort === "oldest") {
        filtered.sort((a, b) => Number(a.id) - Number(b.id));

    } else if (sort === "az") {
        filtered.sort((a, b) =>
            (a.title || "").localeCompare(b.title || "")
        );
    }

    if (noteCount) {
        noteCount.textContent = notes.length;
    }

    if (filtered.length === 0) {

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

    filtered.forEach(note => {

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


// ==========================================
// WORD COUNT
// ==========================================

function updateWordCount() {

    if (!contentInput || !wordCount) return;

    const text = contentInput.value.trim();

    const words = text
        ? text.split(/\s+/).length
        : 0;

    wordCount.textContent =
        words + (words === 1 ? " word" : " words");
}


// ==========================================
// DRAFT TRACKING
// ==========================================

function getDraft() {
    return JSON.stringify({
        title: titleInput.value,
        content: contentInput.value,
        photos: currentPhotos
    });
}

function markDraftChanged() {

    updateWordCount();

    if (saveStatus) {
        saveStatus.textContent =
            getDraft() === originalDraft
                ? "All changes saved"
                : "Unsaved changes";
    }
}


// ==========================================
// PHOTO ATTACHMENTS
// ==========================================

function renderPhotos() {

    if (!photoPreview) return;

    photoPreview.innerHTML = "";

    currentPhotos.forEach((photo, index) => {

        const item = document.createElement("div");
        item.className = "photo-item";

        const img = document.createElement("img");
        img.src = photo;
        img.alt = "Attached note photo";

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-photo";
        removeBtn.type = "button";
        removeBtn.textContent = "×";

        removeBtn.setAttribute(
            "aria-label",
            "Remove photo"
        );

        removeBtn.addEventListener("click", () => {

            currentPhotos.splice(index, 1);

            renderPhotos();
            markDraftChanged();
        });

        item.append(img, removeBtn);
        photoPreview.appendChild(item);
    });
}


// ==========================================
// COMPRESS PHOTOS
// ==========================================

function compressPhoto(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => {

            const image = new Image();

            image.onload = () => {

                const maxSize = 1400;

                let width = image.width;
                let height = image.height;

                if (width > maxSize || height > maxSize) {

                    const scale = Math.min(
                        maxSize / width,
                        maxSize / height
                    );

                    width = Math.round(width * scale);
                    height = Math.round(height * scale);
                }

                const canvas = document.createElement("canvas");

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");

                context.drawImage(
                    image,
                    0,
                    0,
                    width,
                    height
                );

                resolve(
                    canvas.toDataURL("image/jpeg", 0.72)
                );
            };

            image.onerror = reject;
            image.src = reader.result;
        };

        reader.onerror = reject;

        reader.readAsDataURL(file);
    });
}


// ==========================================
// ADD PHOTOS
// ==========================================

async function addPhotos(files) {

    for (const file of Array.from(files)) {

        if (!file.type.startsWith("image/")) {
            continue;
        }

        if (currentPhotos.length >= 4) {

            alert("You can attach up to 4 photos per note.");

            break;
        }

        try {

            const compressed = await compressPhoto(file);

            currentPhotos.push(compressed);

            renderPhotos();
            markDraftChanged();

        } catch (error) {

            alert("This photo could not be opened. Try a JPEG or PNG image.");
        }
    }
}


// ==========================================
// UPLOAD PHOTOS BUTTON
// ==========================================

if (uploadPhotoBtn && uploadPhotoInput) {

    uploadPhotoBtn.addEventListener("click", () => {
        uploadPhotoInput.click();
    });

    uploadPhotoInput.addEventListener("change", async () => {

        await addPhotos(uploadPhotoInput.files);

        uploadPhotoInput.value = "";
    });
}


// ==========================================
// TAKE PHOTO BUTTON
// ==========================================

if (takePhotoBtn && takePhotoInput) {

    takePhotoBtn.addEventListener("click", () => {
        takePhotoInput.click();
    });

    takePhotoInput.addEventListener("change", async () => {

        await addPhotos(takePhotoInput.files);

        takePhotoInput.value = "";
    });
}


// ==========================================
// SHARE NOTE
// ==========================================

if (shareBtn) {

    shareBtn.addEventListener("click", async () => {

        const title =
            titleInput.value.trim() || "Untitled note";

        const content = contentInput.value.trim();

        if (!content && !titleInput.value.trim()) {

            alert("Write something before sharing.");

            return;
        }

        const text = title + "\n\n" + content;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: title,
                    text: text
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(text);

                alert("Your note has been copied. You can now share it.");

            } else {

                alert("Sharing is not supported in this browser.");
            }

        } catch (error) {

            if (error.name !== "AbortError") {
                alert("Unable to share this note right now.");
            }
        }
    });
}


// ==========================================
// SHOW EDITOR
// ==========================================

function showEditor() {

    if (!editorScreen) return;

    editorScreen.classList.add("active");

    editorScreen.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";
}


// ==========================================
// CLOSE EDITOR
// ==========================================

function hideEditor() {

    if (!editorScreen) return;

    editorScreen.classList.remove("active");

    editorScreen.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

    currentNoteId = null;

    displayNotes(searchInput ? searchInput.value : "");
}


// ==========================================
// CREATE NEW NOTE
// ==========================================

if (newNoteBtn) {

    newNoteBtn.addEventListener("click", () => {

        currentNoteId = null;

        titleInput.value = "";
        contentInput.value = "";

        currentPhotos = [];

        renderPhotos();

        originalDraft = getDraft();

        if (saveStatus) {
            saveStatus.textContent = "New note";
        }

        updateWordCount();

        showEditor();

        setTimeout(() => titleInput.focus(), 150);
    });
}


// ==========================================
// OPEN EXISTING NOTE
// ==========================================

function openNote(id) {

    const note = notes.find(
        note => String(note.id) === String(id)
    );

    if (!note) return;

    currentNoteId = note.id;

    titleInput.value = note.title || "";
    contentInput.value = note.content || "";

    currentPhotos = [...(note.photos || [])];

    renderPhotos();

    originalDraft = getDraft();

    if (saveStatus) {
        saveStatus.textContent = "Your saved note";
    }

    updateWordCount();

    showEditor();
}


// ==========================================
// SAVE NOTE
// ==========================================

if (saveBtn) {

    saveBtn.addEventListener("click", () => {

        const title = titleInput.value.trim();
        const content = contentInput.value;

        if (!title && !content.trim() && currentPhotos.length === 0) {

            alert("Please write something or attach a photo before saving.");

            titleInput.focus();

            return;
        }

        const finalTitle = title || "Untitled note";

        if (currentNoteId !== null) {

            const note = notes.find(
                note => String(note.id) === String(currentNoteId)
            );

            if (note) {

                note.title = finalTitle;
                note.content = content;
                note.photos = [...currentPhotos];
            }

        } else {

            const newNote = {
                id: Date.now(),
                title: finalTitle,
                content: content,
                photos: [...currentPhotos]
            };

            notes.unshift(newNote);
        }

        if (saveToStorage()) {

            originalDraft = getDraft();

            hideEditor();
        }
    });
}


// ==========================================
// DELETE NOTE
// ==========================================

if (deleteBtn) {

    deleteBtn.addEventListener("click", () => {

        if (currentNoteId === null) {

            hideEditor();

            return;
        }

        const confirmed = confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmed) return;

        const previousNotes = [...notes];

        notes = notes.filter(
            note => String(note.id) !== String(currentNoteId)
        );

        if (saveToStorage()) {

            hideEditor();

        } else {

            notes = previousNotes;
        }
    });
}


// ==========================================
// BACK BUTTON
// ==========================================

if (backBtn) {

    backBtn.addEventListener("click", () => {

        if (getDraft() !== originalDraft) {

            const leave = confirm(
                "You have unsaved changes. Leave without saving?"
            );

            if (!leave) return;
        }

        hideEditor();
    });
}


// ==========================================
// TRACK CHANGES
// ==========================================

titleInput.addEventListener("input", markDraftChanged);

contentInput.addEventListener("input", markDraftChanged);


// ==========================================
// SEARCH NOTES
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", () => {

        displayNotes(searchInput.value);
    });
}


// ==========================================
// SORT NOTES
// ==========================================

if (sortNotes) {

    sortNotes.addEventListener("change", () => {

        displayNotes(searchInput ? searchInput.value : "");
    });
}


// ==========================================
// LIGHT AND DARK MODE
// ==========================================

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark", isDark);

    if (themeBtn) {

        themeBtn.textContent = isDark ? "🌙" : "✨";

        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    if (themeMeta) {

        themeMeta.setAttribute(
            "content",
            isDark ? "#0c1220" : "#f4f6fb"
        );
    }

    try {

        localStorage.setItem("titanTheme", theme);

    } catch (error) {

        console.warn("Theme preference could not be saved.");
    }
}


// RESTORE THEME

let savedTheme = "light";

try {

    savedTheme = localStorage.getItem("titanTheme") || "light";

} catch (error) {

    savedTheme = "light";
}

applyTheme(savedTheme === "dark" ? "dark" : "light");


// SWITCH THEME

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        const newTheme = document.body.classList.contains("dark")
            ? "light"
            : "dark";

        applyTheme(newTheme);
    });
}


// ==========================================
// ESCAPE KEY
// ==========================================

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        editorScreen &&
        editorScreen.classList.contains("active")
    ) {

        if (backBtn) {
            backBtn.click();
        }
    }
});


// ==========================================
// START TITAN NOTE V3
// ==========================================

displayNotes();

updateWordCount();

console.log("Titan Note V3 is ready.");
