
const AboutSection=(props:any)=>{
   
    return(
<div>
    {Object.keys(props).map((key:string)=>key!="Name" &&<div>
        <div className="text-xl font-semibold mt-4 mb-2">{key}</div>
       {key!='Website' && <div className="text-justify text-mine-shaft-300">{props[key]}</div>}
       {key==='Website' && <a className="text-justify text-mine-shaft-300 hover:text-bright-sun-400" href={props[key]} target="_blank">{props[key]}</a>}
        </div>)}
</div>
    )
}
export default AboutSection