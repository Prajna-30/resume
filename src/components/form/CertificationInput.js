import React from "react"

function CertificationInput({data,setData}){

const addCert=()=>{

setData({...data,certifications:[...data.certifications,""]})

}

const updateCert=(i,val)=>{

const c=[...data.certifications]
c[i]=val

setData({...data,certifications:c})

}

return(

<div>

<h3>Certifications</h3>

{data.certifications.map((c,i)=>(

<input
key={i}
placeholder="Certification"
onChange={(e)=>updateCert(i,e.target.value)}
/>

))}

<button onClick={addCert}>Add Certification</button>

</div>

)

}

export default CertificationInput