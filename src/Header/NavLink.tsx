import { Link, useLocation } from "react-router-dom";

const NavLink=()=>{
const links=[
    {name:"Find Jobs", URL:"Find-Jobs"},
    {name:"Find Talent", URL:"Find-Talent"},
    {name:"Post Job", URL:"post-job"},
    {name:"Posted Jobs", URL:"posted-jobs"},
    {name:"Job History", URL:"job-history"},
    {name:"Signup", URL:"signup"},
]
const location=useLocation()
    return  <div className="flex gap-3 text-mine-shaft-300 h-full items-center">
    {links.map((link, index)=> <div className={location.pathname=='/'+link.URL ?"border-b-2 text-bright-sun-400 border-bright-sun-400":"border-transparent"} key={index}>
        <Link to={"/"+link.URL} >{link.name}</Link></div> )}
</div>
}
export default NavLink;