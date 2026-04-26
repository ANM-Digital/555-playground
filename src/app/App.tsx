import Editor from "../components/Editor";
import FileExplorer from "../components/FileExplorer";
import Preview from "../components/Preview";
import Console from "../components/Console";

export default function App() {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "200px 1fr 1fr",
      height: "100vh",
      background: "#111",
      color: "white"
    }}>
      <div style={{ border: "1px solid red" }}>
        <FileExplorer />
      </div>

      <div style={{ border: "1px solid green" }}>
        <Editor />
      </div>

      <div style={{ border: "1px solid blue", display: "flex", flexDirection: "column" }}>
        <Preview />
        <Console />
      </div>
    </div>
  );
}