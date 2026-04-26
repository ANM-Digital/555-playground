import { useStore } from "../store/useStore";

export default function Editor(){
  const {files,activeFile,setFile}=useStore();
  return <textarea value={files[activeFile]}
    onChange={e=>setFile(activeFile,e.target.value)}
    style={{width:"100%",height:"100%"}} />;
}
