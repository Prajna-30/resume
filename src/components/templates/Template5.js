import React from "react"

function Template5({data}){

return(

<div className="template template5">

<h1>{data.name}</h1>

<p>
{data.email} | {data.phone}
</p>

<h2>Technical Skills</h2>
<ul>
{data.skills?.technical?.map((skill,i)=>(
<li key={i}>{skill}</li>
))}
</ul>

<h2>Soft Skills</h2>
<ul>
{data.skills?.soft?.map((skill,i)=>(
<li key={i}>{skill}</li>
))}
</ul>

<h2>Education</h2>

{data.education?.map((e,i)=>(
<div key={i}>
<strong>{e.degree}</strong>
<p>{e.college} - {e.year}</p>
</div>
))}

<h2>Projects</h2>

{data.projects?.map((project,i)=>(

<div key={i} className="project-item">

<strong>{project.title}</strong>

<p>{project.description}</p>

</div>

))}

</div>

)

}

export default Template5