import { register } from "../../engine/registry";
import { createHTMLShell } from "../../engine/sandbox";

register({
  extensions: [".js"],
  async run({ iframe, files, entry }) {
    iframe.srcdoc = createHTMLShell({ js: files[entry] });
  },
});
