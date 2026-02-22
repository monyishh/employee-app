import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [u,setU]=useState("");
  const [p,setP]=useState("");
  const nav=useNavigate();

  const login=()=>{
    if(u==="testuser" && p==="Test123"){
      nav("/list");
    }else{
      alert("Wrong credentials");
    }
  };

  return(
    <div style={{textAlign:"center",marginTop:100}}>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e=>setU(e.target.value)}/><br/><br/>
      <input type="password" placeholder="Password" onChange={e=>setP(e.target.value)}/><br/><br/>
      <button onClick={login}>Login</button>
    </div>
  );
}