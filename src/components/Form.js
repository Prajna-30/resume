import React,{useState} from "react"

function Form({setData}){

const [form,setForm] = useState({
name:"",
email:"",
phone:"",
location:"",
linkedin:"",
github:"",
portfolio:"",
summary:"",
skills:"",
education:"",
experience:"",
projects:"",
image:""
})

function handleChange(e){

const {name,value} = e.target
setForm({...form,[name]:value})

}

function handleImage(e){

const file = e.target.files[0]

const reader = new FileReader()

reader.onload = ()=>{
setForm({...form,image:reader.result})
}

reader.readAsDataURL(file)

}

function submit(e){

e.preventDefault()
setData(form)

}

return(

<form className="form" onSubmit={submit}>

<h2>Personal Info</h2>

<input name="name" placeholder="Full Name" onChange={handleChange}/>
<input name="email" placeholder="Email" onChange={handleChange}/>
<input name="phone" placeholder="Phone" onChange={handleChange}/>
<input name="location" placeholder="Location" onChange={handleChange}/>

<input name="linkedin" placeholder="LinkedIn" onChange={handleChange}/>
<input name="github" placeholder="GitHub" onChange={handleChange}/>
<input name="portfolio" placeholder="Portfolio" onChange={handleChange}/>

<textarea name="Objectives" placeholder="Professional Objectives" onChange={handleChange}/>

<h2>Skills</h2>
<textarea name="skills" placeholder="React, Python, CSS" onChange={handleChange}/>

<h2>Education</h2>
<textarea name="education" placeholder="Degree, College, Year" onChange={handleChange}/>

<h2>Experience</h2>
<textarea name="experience" placeholder="Company, Role" onChange={handleChange}/>

<h2>Projects</h2>
<textarea name="projects" placeholder="Project Title - Description" onChange={handleChange}/>

<h2>Profile Image</h2>

<input type="file" onChange={handleImage}/>

<button type="submit">Generate Resume</button>

</form>

)

}

export default Form