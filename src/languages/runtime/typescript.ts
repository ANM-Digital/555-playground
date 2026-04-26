import { register } from "../../engine/registry";
import { createHTMLShell } from "../../engine/sandbox";

register({
  extensions: [".ts", ".tsx"],

  async run({ iframe, files, entry }) {
    const code = files[entry];

    iframe.srcdoc = `
      <html>
        <body>
          <div id="root"></div>

          <script src="https://unpkg.com/typescript@latest/lib/typescript.js"></script>
          <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>

          <script>
            try {
              // Transpile TypeScript → JavaScript
              const jsCode = ts.transpile(\`${code}\`);

              // Run the transpiled code
              eval(jsCode);

              // Try rendering React if present
              if (window.App) {
                ReactDOM.createRoot(document.getElementById("root"))
                  .render(React.createElement(window.App));
              }

            } catch (e) {
              document.body.innerHTML = "<pre style='color:red'>" + e + "</pre>";
            }
          <\/script>
        </body>
      </html>
    `;
  },
});

