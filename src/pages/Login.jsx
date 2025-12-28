import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({setIsAuth}){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const emailRef = useRef();
    const navigate = useNavigate();

    useEffect(()=> {
        emailRef.current.focus;
    },[]);

    const handlelogin =()=> {
        if(email==="admin@gmail.com" && password==="admin@1234"){
            alert("Login success");
            setIsAuth(true);
            navigate("/admin");
        } else{
            alert("wrong email or password");
        }
    };
    return(
        <div>
            <h2>Login</h2>
            <input type="email" ref={emailRef} placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button onClick={handlelogin}>Login</button>
        </div>
    );
}
export default Login;