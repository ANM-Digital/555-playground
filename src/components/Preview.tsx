import { useEffect,useRef } from "react";
import { run } from "../engine/runner";
import { useStore } from "../store/useStore";

export default function Preview(){
  const ref=useRef(null);
  const {files,activeFile}=useStore();

  useEffect(()=>{
    if(ref.current){
      const t=setTimeout(()=>run({
        iframe:ref.current,
        files,
        entry:activeFile
      }),300);
      return ()=>clearTimeout(t);
    }
  },[files,activeFile]);

  return <iframe ref={ref} sandbox="allow-scripts"
    style={{width:"100%",height:"100%"}} />;
}
