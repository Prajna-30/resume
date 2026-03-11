import React,{useState} from "react"
import html2pdf from "html2pdf.js"

import Template1 from "../templates/Template1"
import Template2 from "../templates/Template2"
import Template3 from "../templates/Template3"
import Template4 from "../templates/Template4"
import Template5 from "../templates/Template5"
import TemplateModern from "../templates/TemplateModern"

function ResumePreview({data}){

const [template,setTemplate]=useState(6)

const downloadPDF=()=>{

const element=document.getElementById("resume")

const opt={
margin:0,
filename:"resume.pdf",
image:{type:"jpeg",quality:1},
html2canvas:{scale:3},
jsPDF:{unit:"mm",format:"a4",orientation:"portrait"}
}

html2pdf().set(opt).from(element).save()

}

const saveResume=()=>{

localStorage.setItem("resumeData",JSON.stringify(data))

alert("Resume Saved!")

}

const renderTemplate=()=>{

switch(template){

case 1: return <Template1 data={data}/>
case 2: return <Template2 data={data}/>
case 3: return <Template3 data={data}/>
case 4: return <Template4 data={data}/>
case 5: return <Template5 data={data}/>
default: return <TemplateModern data={data}/>

}

}

return(

<div className="preview">

{/* TOOLBAR */}

<div className="toolbar">

<div className="left-tools">

<select
value={template}
onChange={(e)=>setTemplate(Number(e.target.value))}
>

<option value={6}>Modern Template</option>
<option value={1}>Template 1</option>
<option value={2}>Template 2</option>
<option value={3}>Template 3</option>
<option value={4}>Template 4</option>
<option value={5}>Template 5</option>

</select>

<button onClick={saveResume} className="save-btn">
Save
</button>

</div>

<div className="right-tools">

<button onClick={downloadPDF} className="download-btn">
Download PDF
</button>

</div>

</div>

{/* RESUME */}

<div id="resume" className="resume">

{renderTemplate()}

</div>

</div>

)

}

export default ResumePreview