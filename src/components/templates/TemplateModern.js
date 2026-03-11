import React from "react"

function TemplateModern({data}){

return(

<div className="template-modern">

<div className="header">

{data.image && (
<img src={data.image} className="photo" alt="profile"/>
)}

<h1>{data.name}</h1>

<p>
{data.email} | {data.phone} | {data.location}
</p>

<p>
<a href={data.linkedin}>LinkedIn</a> |
<a href={data.github}> GitHub</a>
</p>

</div>

<h2>Summary</h2>
<p>{data.summary}</p>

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

<h2>Certifications</h2>
<ul>
{data.certifications?.map((c,i)=>(
<li key={i}>{c}</li>
))}
</ul>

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

export default TemplateModern