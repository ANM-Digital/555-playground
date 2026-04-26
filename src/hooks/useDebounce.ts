/* ================= ROOT ================= */

body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0f0f13;
  color: #ffffff;
}

/* ================= LAYOUT ================= */

.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  display: flex;
  flex: 1;
}

/* ================= FILE EXPLORER ================= */

.file-explorer {
  width: 200px;
  background: #111;
  border-right: 1px solid #2a2a2a;
  padding: 10px;
}

.file-explorer h4 {
  margin: 0 0 10px;
  font-size: 14px;
  color: #aaa;
}

.file-item {
  padding: 6px 8px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 13px;
}

.file-item:hover {
  background: #1a1a1f;
}

.file-item.active {
  background: #1e1e1e;
}

/* ================= EDITOR ================= */

.editor {
  flex: 1;
  height: 100%;
  background: #1e1e1e;
}

/* ================= PREVIEW ================= */

.preview-container {
  width: 50%;
  background: #ffffff;
  border-left: 1px solid #2a2a2a;
  position: relative;
}

.preview-container iframe {
  width: 100%;
  height: 100%;
  border: none;
}

/* ================= TOOLBAR ================= */

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: #111;
  border-bottom: 1px solid #2a2a2a;
}

.toolbar-left {
  display: flex;
  gap: 10px;
}

.toolbar button {
  background: #2a2a2a;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.toolbar button:hover {
  background: #3a3a3a;
}

.toolbar button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ================= ERROR ================= */

.error {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1e0000;
  color: #ff6b6b;
  padding: 10px;
  font-size: 13px;
  border-top: 1px solid #400;
}