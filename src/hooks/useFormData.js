import {useState} from "react"

export default function useFormData(){

const [data,setData] = useState({

name:"",
email:"",
phone:"",
location:"",
linkedin:"",
github:"",
summary:"",
skills:{
technical:[],
soft:[]
},
education:[],
certifications:[],
projects:[],

})

return {data,setData}

}