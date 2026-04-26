import { register } from "../../engine/registry";
import { createHTMLShell } from "../../engine/sandbox";

register({
  extensions: [".html"],
  async run({ iframe, files, entry }) {
    iframe.srcdoc = createHTMLShell({
      html: files[entry],
      css: files["styles.css"],
      js: files["main.js"],
    });
  },
});
