import React,{useState} from "react";
import {useNavigate} from "react-router-dom";
import "../../styles/auth.css";

function Login(){

const navigate = useNavigate();

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [show,setShow]=useState(false);

const handleLogin=()=>{
if(email && password){
navigate("/builder");
}
}

return(

<div className="login-container">

<div className="login-card">

<h1 className="logo">ResumeForge</h1>

<h2>Welcome Back</h2>

<p className="subtitle">
Login to continue building your resume
</p>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<div className="password-box">

<input
type={show ? "text" : "password"}
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<span
className="toggle"
onClick={()=>setShow(!show)}
>
{show ? "🙈" : "👁"}
</span>

</div>

<button
className="login-btn"
onClick={handleLogin}
>
Login
</button>

<button className="google-btn">
Continue with Google
</button>

<p className="signup-text">
Don't have an account?
<span onClick={()=>navigate("/signup")}>
 Sign Up
</span>
</p>

</div>

</div>

)

}

export default Login