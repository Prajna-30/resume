import React, { useState } from "react";
import Form from "./components/Form";
import ResumePreview from "./components/ResumePreview";

function App() {

const [data,setData] = useState({})
const [template,setTemplate] = useState(1)

return (

<div className="container">

<h1>Resume Forger</h1>

<Form setData={setData}/>

<div className="template-buttons">

<h3>Select Template</h3>

<button onClick={()=>setTemplate(1)}>Template 1</button>
<button onClick={()=>setTemplate(2)}>Template 2</button>
<button onClick={()=>setTemplate(3)}>Template 3</button>
<button onClick={()=>setTemplate(4)}>Template 4</button>
<button onClick={()=>setTemplate(5)}>Template 5</button>

</div>

<ResumePreview data={data} template={template}/>

</div>

)
}

export default App