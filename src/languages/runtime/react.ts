import { register } from "../../engine/registry";

register({
  extensions: [".jsx"],
  async run({ iframe, files, entry }) {
    const code = files[entry];

    iframe.srcdoc = `
      <html>
        <body>
          <div id="root"></div>

          <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

          <script type="text/babel">
            try {
              ${code}

              const AppComponent = window.App || (typeof exports !== "undefined" && exports.default);

              ReactDOM.createRoot(document.getElementById("root"))
                .render(React.createElement(AppComponent));

            } catch(e) {
              document.body.innerHTML = "<pre>" + e + "</pre>";
            }
          </script>
        </body>
      </html>
    `;
  },
});