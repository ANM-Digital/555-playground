import { register } from "../../engine/registry";

register({
  extensions: [".json"],
  async run({ iframe, files, entry }) {
    iframe.srcdoc =
      "<pre>" + JSON.stringify(JSON.parse(files[entry]), null, 2) + "</pre>";
  },
});
