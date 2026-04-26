import { create } from "zustand";

export const useStore = create(set => ({
  files: {
    "index.html": "<div id='root'></div>",
    "App.jsx": "export default function App(){ return <h1>Hello React</h1> }"
  },
  activeFile: "App.jsx",
  logs: [],
  setFile: (n,c)=>set(s=>({files:{...s.files,[n]:c}})),
  setActiveFile: n=>set({activeFile:n}),
  addLog: l=>set(s=>({logs:[...s.logs,l]}))
}));
