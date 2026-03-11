import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useFormData from "../hooks/useFormData";

import ResumeForm from "../components/form/ResumeForm";
import ResumePreview from "../components/preview/ResumePreview";

import "../styles/form.css";
import "../styles/resume.css";

function BuilderPage(){

const { data, setData } = useFormData();

const navigate = useNavigate();

/* check login */

useEffect(() => {

const user = localStorage.getItem("user");

if(!user){
navigate("/login");
}

}, [navigate]);

return(

<div className="container">

<h1 className="title">Resume Builder</h1>

<div className="builder">

<ResumeForm data={data} setData={setData} />

<ResumePreview data={data} />

</div>

</div>

)

}

export default BuilderPage