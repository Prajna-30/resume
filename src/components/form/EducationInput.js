import React from "react"

function EducationInput({data,setData}){

const addEdu=()=>{

setData({
...data,
education:[...data.education,{degree:"",college:"",year:""}]
})

}

const updateEdu = (index, field, value) => {

const updated = [...data.education]

updated[index][field] = value

setData({
...data,
education: updated
})

}

return(

<div>

<h3>Education</h3>

{data.education.map((e,i)=>(

<div key={i}>

<input
placeholder="Degree"
onChange={(ev)=>updateEdu(i,"degree",ev.target.value)}
/>

<input
placeholder="College"
onChange={(ev)=>updateEdu(i,"college",ev.target.value)}
/>

<input
placeholder="Year"
onChange={(ev)=>updateEdu(i,"year",ev.target.value)}
/>

</div>

))}

<button onClick={addEdu}>Add Education</button>

</div>

)

}

export default EducationInput