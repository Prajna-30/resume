import React,{useRef} from "react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

import Template1 from "./Template1"
import Template2 from "./Template2"
import Template3 from "./Template3"
import Template4 from "./Template4"
import Template5 from "./Template5"

function ResumePreview({data,template}){

const ref = useRef()

const download = async()=>{

const canvas = await html2canvas(ref.current)

const img = canvas.toDataURL("image/png")

const pdf = new jsPDF("p","mm","a4")

pdf.addImage(img,"PNG",0,0,210,297)

pdf.save("resume.pdf")

}

function renderTemplate(){

switch(template){

case 1: return <Template1 data={data}/>
case 2: return <Template2 data={data}/>
case 3: return <Template3 data={data}/>
case 4: return <Template4 data={data}/>
case 5: return <Template5 data={data}/>

default: return <Template1 data={data}/>
}

}

return(

<div>

<div className="buttons">

<button onClick={download}>Download PDF</button>
<button onClick={()=>window.print()}>Print</button>

</div>

<div ref={ref} className="resume">

{renderTemplate()}

</div>

</div>

)

}

export default ResumePreview