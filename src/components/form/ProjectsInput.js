import React from "react";

function ProjectsInput({data,setData}){

const addProject = () => {

setData({
...data,
projects:[
...data.projects,
{title:"", description:""}
]
})

}

const updateProject = (index,field,value) => {

const updated=[...data.projects]

updated[index][field]=value

setData({
...data,
projects:updated
})

}

const removeProject = (index) => {

const updated=[...data.projects]

updated.splice(index,1)

setData({
...data,
projects:updated
})

}

return(

<div>

<h2>Projects</h2>

{data.projects.map((project,i)=>(

<div key={i} className="project-box">

<input
placeholder="Project Title"
value={project.title}
onChange={(e)=>updateProject(i,"title",e.target.value)}
/>

<textarea
placeholder="Project Description"
value={project.description}
onChange={(e)=>updateProject(i,"description",e.target.value)}
/>

<button
type="button"
onClick={()=>removeProject(i)}
className="remove-btn"
>
Remove
</button>

</div>

))}

<button
type="button"
onClick={addProject}
className="add-btn"
>
Add Project
</button>

</div>

)

}

export default ProjectsInput