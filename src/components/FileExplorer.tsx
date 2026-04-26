import { useStore } from "../store/useStore";

export default function FileExplorer(){
  const {files,setActiveFile}=useStore();
  return <div>
    {Object.keys(files).map(f=>
      <div key={f} onClick={()=>setActiveFile(f)}>{f}</div>
    )}
  </div>;
}
