import React,{useState} from "react";
import {useNavigate} from "react-router-dom";
import "../../styles/auth.css";

function Signup(){

const navigate = useNavigate();

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleSignup=()=>{

if(name && email && password){
navigate("/builder");
}

};

return(

<div className="login-page">

{/* LEFT SIDE */}

<div className="login-left">

<h1>ResumeForge</h1>

<p>
Create your account and start building your
professional resume today.
</p>

</div>


{/* RIGHT SIDE */}

<div className="login-right">

<div className="login-box">

<h2>Create Account</h2>

<input
type="text"
placeholder="Full Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="login-btn"
onClick={handleSignup}
>
Sign Up
</button>

<p className="signup-text">

Already have an account?

<span onClick={()=>navigate("/login")}>
 Login
</span>

</p>

</div>

</div>

</div>

)

}

export default Signup