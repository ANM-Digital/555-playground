export function createHTMLShell({ html = "", css = "", js = "" }) {
  return `
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}

        <script>
          const send = (t, d) => parent.postMessage({ type: t, data: d }, "*");

          ["log","error","warn"].forEach(t => {
            const o = console[t];
            console[t] = (...a) => {
              send(t, a.join(" "));
              o(...a);
            };
          });

          try {
            ${js}
          } catch (e) {
            send("error", e.message);
            document.body.innerHTML += "<pre>" + e + "</pre>";
          }
        <\/script>
      </body>
    </html>
  `;
}