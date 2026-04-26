// ========================================
// Bootstrap: Register all language handlers
// ========================================

// Runtime languages (execute code)
import "../languages/runtime/javascript";
import "../languages/runtime/react";
import "../languages/runtime/typescript";

// Markup languages (render HTML/CSS)
import "../languages/markup/html";

// Static languages (display only)
import "../languages/static/json";

// ----------------------------------------
// IMPORTANT:
// - Each imported file self-registers
//   via the registry system
// - Do NOT add logic here
// - Do NOT export anything
// ----------------------------------------