import type { LanguageHandler } from "./types";

function stripModuleSyntax(code: string): string {
  return code
    // remove imports
    .replace(/^\s*import\s+.*?from\s+['"][^'"]+['"]\s*;?/gm, "")

    // export default function/class
    .replace(
      /^\s*export\s+default\s+function\s+(\w+)/gm,
      "module.exports.default = function $1"
    )
    .replace(
      /^\s*export\s+default\s+class\s+(\w+)/gm,
      "module.exports.default = class $1"
    )

    // export default anything
    .replace(/^\s*export\s+default\s+/gm, "module.exports.default = ")

    // named exports
    .replace(/^\s*export\s+(function|class|const|let|var)\s+/gm, "$1 ")

    // export { ... }
    .replace(/^\s*export\s+\{[^}]*\}\s*;?/gm, "");
}

export const reactHandler: LanguageHandler = {
  extensions: [".jsx", ".tsx"],

  async run(ctx) {
    console.log("🔥 MULTI-FILE REACT ENGINE ACTIVE");

    const doc = ctx.iframe.contentDocument!;
    doc.open();

    doc.write(`
      <html>
        <head>
          <style>
            html, body {
              margin: 0;
              padding: 0;
              height: 100%;
              background: #111;
              color: white;
              font-family: system-ui, sans-serif;
            }

            #root {
              height: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            /* Force all text white */
            * {
              color: white;
            }
          </style>
        </head>

        <body>
          <div id="root"></div>

          <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

          <script>
            try {
              const files = ${JSON.stringify(ctx.files)};
              const moduleCache = {};

              function normalizePath(path) {
                if (path.startsWith(".")) return path;
                return "./" + path;
              }

              function require(path) {
                path = normalizePath(path);

                if (moduleCache[path]) {
                  return moduleCache[path].exports;
                }

                const code = files[path];

                if (!code) {
                  throw new Error("Module not found: " + path);
                }

                const exports = {};
                const module = { exports };

                const cleaned = (${stripModuleSyntax.toString()})(code);

                const compiled = Babel.transform(cleaned, {
                  presets: ["react"]
                }).code;

                const fn = new Function(
                  "require",
                  "module",
                  "exports",
                  "React",
                  ...Object.keys(React),
                  compiled
                );

                fn(
                  require,
                  module,
                  exports,
                  React,
                  ...Object.values(React)
                );

                moduleCache[path] = module;

                return module.exports;
              }

              const App = require("${ctx.entry}").default;

              if (!App) {
                throw new Error("No default export in entry file");
              }

              const root = ReactDOM.createRoot(document.getElementById("root"));

              root.render(
                React.createElement("div", { style: { textAlign: "center" } },
                  React.createElement(App)
                )
              );

            } catch (e) {
              document.body.innerHTML =
                "<pre style='color:red'>" + e + "\\n" + (e.stack || "") + "</pre>";
            }
          </script>
        </body>
      </html>
    `);

    doc.close();
  }
};
