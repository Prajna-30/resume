import React, { useState } from "react";

const technicalSuggestions = [
"Java","Python","React","Node.js","SQL","MongoDB",
"HTML","CSS","JavaScript","Machine Learning","Docker"
];

const softSuggestions = [
"Communication","Leadership","Teamwork",
"Problem Solving","Time Management",
"Critical Thinking","Adaptability"
];

function SkillsInput({ data, setData }) {

const [techInput,setTechInput] = useState("");
const [softInput,setSoftInput] = useState("");

/* ADD SKILL */

const addSkill = (type,value)=>{

if(value.trim()==="") return;

setData({
...data,
skills:{
...data.skills,
[type]:[...data.skills[type],value]
}
});

};

/* REMOVE SKILL */

const removeSkill = (type,index)=>{

const updated = [...data.skills[type]];
updated.splice(index,1);

setData({
...data,
skills:{
...data.skills,
[type]:updated
}
});

};

return(

<div>

{/* TECHNICAL SKILLS */}

<h2>Technical Skills</h2>

<div className="skills-input-container">

{data.skills.technical.map((skill,i)=>(
<div key={i} className="skill-tag">
{skill}
<span
className="remove-skill"
onClick={()=>removeSkill("technical",i)}
>
✕
</span>
</div>
))}

<input
value={techInput}
list="technicalSuggestions"
placeholder="Type skill and press Enter"
className="skill-input"
onChange={(e)=>setTechInput(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter"){
e.preventDefault();
addSkill("technical",techInput);
setTechInput("");
}
}}
/>

</div>

<datalist id="technicalSuggestions">
{technicalSuggestions.map((s,i)=>(
<option key={i} value={s}/>
))}
</datalist>


{/* SOFT SKILLS */}

<h2>Soft Skills</h2>

<div className="skills-input-container">

{data.skills.soft.map((skill,i)=>(
<div key={i} className="skill-tag">
{skill}
<span
className="remove-skill"
onClick={()=>removeSkill("soft",i)}
>
✕
</span>
</div>
))}

<input
value={softInput}
list="softSuggestions"
placeholder="Type skill and press Enter"
className="skill-input"
onChange={(e)=>setSoftInput(e.target.value)}
onKeyDown={(e)=>{
if(e.key==="Enter"){
e.preventDefault();
addSkill("soft",softInput);
setSoftInput("");
}
}}
/>

</div>

<datalist id="softSuggestions">
{softSuggestions.map((s,i)=>(
<option key={i} value={s}/>
))}
</datalist>

</div>

);

}

export default SkillsInput;