import { useEffect } from "react";
import { useStore } from "../store/useStore";

export default function Console(){
  const {logs,addLog}=useStore();

  useEffect(()=>{
    const h=e=>{
      if(e.data.type){
        addLog("["+e.data.type+"] "+e.data.data);
      }
    };
    window.addEventListener("message",h);
    return ()=>window.removeEventListener("message",h);
  },[]);

  return <div style={{background:"#111",color:"#0f0",height:"150px"}}>
    {logs.map((l,i)=><div key={i}>{l}</div>)}
  </div>;
}
