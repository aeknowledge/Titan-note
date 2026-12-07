
/* ==========================================
   TITAN NOTE — COMPLETE STYLESHEET
========================================== */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

:root {
    --bg: #f4f6fb;
    --surface: #ffffff;
    --surface-soft: #edf1f8;
    --text: #17233b;
    --muted: #78849b;
    --accent: #287fc2;
    --accent-strong: #1764a5;
    --border: #e1e5ed;
    --shadow: 0 8px 25px rgba(25, 42, 70, .05);
}

body.dark {
    --bg: #0c1220;
    --surface: #172235;
    --surface-soft: #202d42;
    --text: #f2f5fc;
    --muted: #9ba8bd;
    --accent: #62b8f2;
    --accent-strong: #3995d7;
    --border: #29374d;
    --shadow: 0 8px 25px rgba(0, 0, 0, .13);
}


/* ==========================================
   GENERAL
========================================== */

html {
    min-height: 100%;
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
}

body {
    font-family: -apple-system, BlinkMacSystemFont,
        "Segoe UI", sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    min-height: 100dvh;
    overflow-x: hidden;
    transition: background .25s, color .25s;
}

button, input, textarea, select {
    font-family: inherit;
    font-size: 16px;
}

button {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
}

.app {
    width: 100%;
    max-width: 850px;
    margin: auto;
    padding: 24px 24px 15px;
}


/* ==========================================
   HEADER
========================================== */

.topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 30px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 13px;
}

.brand-icon {
    width: 47px;
    height: 47px;
    flex-shrink: 0;
    border-radius: 16px;
    display: grid;
    place-items: center;
    background: var(--surface-soft);
    color: #d6a83d;
    font-size: 25px;
}

.brand-name {
    font-size: 18px;
    font-weight: 750;
    letter-spacing: 2px;
}

.brand-name span {
    color: var(--accent);
}

.theme-btn {
    width: 49px;
    height: 49px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--surface);
    font-size: 24px;
    box-shadow: var(--shadow);
}


/* ==========================================
   SEARCH — TOP POSITION
========================================== */

.top-search-wrap {
    margin-bottom: 55px;
}

.search-box {
    min-height: 57px;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 17px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 17px;
}

.search-box span {
    font-size: 25px;
    color: var(--muted);
}

.search-box input {
    width: 100%;
    min-width: 0;
    min-height: 52px;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text);
    font-size: 16px;
    appearance: none;
}

.search-box input::placeholder {
    color: var(--muted);
}


/* ==========================================
   HERO
========================================== */

.hero {
    margin-bottom: 38px;
}

.eyebrow,
.section-label,
.editor-label {
    color: var(--accent);
    font-size: 11px;
    font-weight: 750;
    letter-spacing: 3.5px;
    margin-bottom: 20px;
}

.hero h1 {
    font-size: clamp(33px, 7vw, 53px);
    line-height: 1.16;
    letter-spacing: -1.8px;
    font-weight: 750;
}

.hero h1 span {
    color: var(--accent);
}

.hero p {
    color: var(--muted);
    font-size: 16px;
    line-height: 1.6;
    margin-top: 18px;
}


/* ==========================================
   CREATE NOTE BUTTON
========================================== */

.toolbar {
    margin-bottom: 65px;
}

.create-btn {
    width: 100%;
    min-height: 57px;
    border: none;
    border-radius: 17px;
    background: var(--accent);
    color: white;
    font-size: 17px;
    font-weight: 650;
    transition: background .2s, transform .2s;
}

.create-btn:active {
    transform: scale(.985);
    background: var(--accent-strong);
}

.create-btn span {
    font-size: 23px;
    vertical-align: -2px;
    margin-right: 4px;
}


/* ==========================================
   COLLECTION
========================================== */

.section-label {
    margin-bottom: 15px;
}

.collection-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 20px;
}

.count-area {
    display: flex;
    align-items: center;
    gap: 12px;
}

.count-area h2 {
    font-size: 25px;
    font-weight: 700;
    letter-spacing: -.6px;
}

.note-count {
    min-width: 35px;
    height: 35px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--surface-soft);
    color: var(--accent);
    font-size: 14px;
    font-weight: 700;
}

.sort-select {
    max-width: 150px;
    min-height: 42px;
    padding: 9px 11px;
    border: 1px solid var(--border);
    border-radius: 13px;
    color: var(--text);
    background: var(--surface);
    outline: none;
    font-size: 13px;
}

.notes-container {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
}


/* ==========================================
   NOTE CARDS
========================================== */

.note-card {
    min-height: 92px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: 19px;
    background: var(--surface);
    box-shadow: var(--shadow);
    cursor: pointer;
    transition: transform .2s, border-color .2s;
}

.note-card:active {
    transform: scale(.985);
}

.note-card h3 {
    font-size: 17px;
    font-weight: 650;
    line-height: 1.45;
    overflow-wrap: anywhere;
}

.note-arrow {
    color: var(--accent);
    font-size: 23px;
    flex-shrink: 0;
}

.empty-state {
    grid-column: 1 / -1;
    padding: 48px 20px;
    text-align: center;
    border: 1px dashed var(--border);
    border-radius: 20px;
    background: var(--surface-soft);
}

.empty-star {
    color: #d6b04d;
    font-size: 35px;
    margin-bottom: 15px;
}

.empty-state h3 {
    font-size: 19px;
    font-weight: 650;
    margin-bottom: 10px;
}

.empty-state p {
    color: var(--muted);
    font-size: 15px;
    line-height: 1.6;
}


/* ==========================================
   FOOTER
========================================== */

.footer {
    border-top: 1px solid var(--border);
    margin-top: 65px;
    padding: 25px 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 11px;
    color: var(--muted);
    flex-wrap: wrap;
    font-size: 13px;
}

.footer span:first-child {
    color: #d6a83d;
}

.footer strong {
    letter-spacing: 2.5px;
    font-size: 11px;
}


/* ==========================================
   FULL SCREEN EDITOR
========================================== */

.editor-screen {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: var(--bg);
    color: var(--text);
    flex-direction: column;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    padding:
        max(16px, env(safe-area-inset-top))
        22px
        max(16px, env(safe-area-inset-bottom));
}

.editor-screen.active {
    display: flex;
}

.editor-topbar {
    width: 100%;
    max-width: 750px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 57px;
    border-bottom: 1px solid var(--border);
}

.back-btn {
    background: transparent;
    border: none;
    color: var(--muted);
    font-size: 15px;
}

.editor-brand {
    font-size: 12px;
    font-weight: 750;
    letter-spacing: 2px;
}

.editor-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.save-btn {
    background: var(--accent);
    color: white;
    border: none;
    border-radius: 12px;
    padding: 11px 21px;
    font-size: 15px;
    font-weight: 650;
}

.share-btn {
    padding: 13px 17px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    color: var(--text);
    font-weight: 650;
}

.editor-content {
    width: 100%;
    max-width: 750px;
    margin: 45px auto 25px;
    flex: 1;
    display: flex;
    flex-direction: column;
}

.editor-label {
    margin-bottom: 22px;
    font-size: 11px;
}

.title-input {
    width: 100%;
    min-height: 55px;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text);
    font-size: 30px;
    font-weight: 700;
    letter-spacing: -.8px;
    padding: 8px 0 16px;
}

.title-input::placeholder,
.content-input::placeholder {
    color: var(--muted);
    opacity: .65;
}

.writing-meta {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    border-bottom: 1px solid var(--border);
    padding: 13px 0;
    color: var(--muted);
    font-size: 12px;
}

.content-input {
    width: 100%;
    min-height: 300px;
    flex: 1;
    resize: none;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text);
    font-size: 17px;
    line-height: 1.8;
    padding: 22px 0;
}

.editor-bottom {
    width: 100%;
    max-width: 750px;
    margin: 0 auto;
    border-top: 1px solid var(--border);
    padding-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--muted);
    font-size: 12px;
}

.delete-btn {
    background: transparent;
    color: #dc5555;
    border: 1px solid #dc5555;
    border-radius: 11px;
    padding: 10px 15px;
    font-size: 14px;
}


/* ==========================================
   PHOTO BUTTONS
========================================== */

.photo-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 18px 0;
}

.photo-toolbar button {
    border: 1px solid var(--border);
    border-radius: 13px;
    padding: 13px 16px;
    background: var(--surface-soft);
    color: var(--text);
    font-size: 14px;
    font-weight: 650;
}


/* ==========================================
   PHOTO PREVIEW
========================================== */

.photo-preview {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 15px;
}

.photo-item {
    position: relative;
    overflow: hidden;
    border-radius: 15px;
    border: 1px solid var(--border);
    background: var(--surface-soft);
}

.photo-item img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
}

.remove-photo {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: #dc4545;
    color: white;
    font-size: 19px;
}


/* ==========================================
   SMALL PHONES
========================================== */

@media (max-width: 600px) {

    .app {
        padding: 22px 20px 12px;
    }

    .topbar {
        margin-bottom: 20px;
    }

    .top-search-wrap {
        margin-bottom: 55px;
    }

    .hero {
        margin-bottom: 32px;
    }

    .hero h1 {
        letter-spacing: -1.4px;
    }

    .hero p {
        font-size: 15px;
        margin-top: 15px;
    }

    .toolbar {
        margin-bottom: 55px;
    }

    .notes-container {
        grid-template-columns: 1fr;
    }

    .collection-heading {
        gap: 8px;
    }

    .count-area h2 {
        font-size: 22px;
    }

    .sort-select {
        max-width: 135px;
    }

    .editor-screen {
        padding-left: 19px;
        padding-right: 19px;
    }

    .editor-content {
        margin-top: 35px;
    }

    .title-input {
        font-size: 26px;
    }

    .content-input {
        font-size: 16px;
    }

    .editor-actions {
        gap: 7px;
    }

    .share-btn,
    .save-btn {
        padding: 11px 13px;
        font-size: 14px;
    }

    .photo-toolbar button {
        flex: 1;
    }

}


/* ==========================================
   EXTRA SMALL PHONES
========================================== */

@media (max-width: 360px) {

    .brand-name {
        font-size: 16px;
        letter-spacing: 1.5px;
    }

    .brand-icon {
        width: 42px;
        height: 42px;
    }

    .theme-btn {
        width: 44px;
        height: 44px;
    }

    .sort-select {
        max-width: 120px;
        font-size: 12px;
    }

}


/* ==========================================
   REDUCED MOTION
========================================== */

@media (prefers-reduced-motion: reduce) {

    *, *::before, *::after {
        transition-duration: .01ms !important;
    }

}
