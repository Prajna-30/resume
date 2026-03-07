import React from "react"

function Template1({data}){

return(

<div className="template1">

<img src={data.image} className="profile"/>

<h1>{data.name}</h1>

<p>{data.email} | {data.phone}</p>

<h2>Summary</h2>
<p>{data.summary}</p>

<h2>Skills</h2>
<p>{data.skills}</p>

<h2>Education</h2>
<p>{data.education}</p>

<h2>Experience</h2>
<p>{data.experience}</p>

<h2>Projects</h2>
<p>{data.projects}</p>

</div>

)

}

export default Template1