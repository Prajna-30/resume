import React from "react"
import SkillsInput from "./SkillsInput"
import EducationInput from "./EducationInput"
import CertificationInput from "./CertificationInput"
import ProjectsInput from "./ProjectsInput";


function ResumeForm({data,setData}){

const handleChange=(e)=>{
const {name,value}=e.target
setData({...data,[name]:value})
}

const handleImage = (e) => {

const file = e.target.files[0]

if(!file){
return
}

const reader = new FileReader()

reader.onload = () => {

setData({
...data,
image: reader.result
})

}

reader.readAsDataURL(file)

}

return(

<div className="form">

<h2>Personal Info</h2>

<input name="name" placeholder="Name" value={data.name} onChange={handleChange}/>
<input name="email" placeholder="Email" value={data.email} onChange={handleChange}/>
<input name="phone" placeholder="Phone" value={data.phone} onChange={handleChange}/>
<input name="location" placeholder="Location" value={data.location} onChange={handleChange}/>

<input name="linkedin" placeholder="LinkedIn URL" value={data.linkedin} onChange={handleChange}/>
<input name="github" placeholder="GitHub URL" value={data.github} onChange={handleChange}/>

<textarea name="summary" placeholder="Professional Summary" value={data.summary} onChange={handleChange}/>

<input type="file" onChange={handleImage}/>

<SkillsInput data={data} setData={setData}/>
<EducationInput data={data} setData={setData}/>
<CertificationInput data={data} setData={setData}/>
<ProjectsInput data={data} setData={setData}/>
</div>

)

}

export default ResumeForm