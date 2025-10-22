
import Marquee from "react-fast-marquee";
import {companies} from "../Data/Data"

const Companies=()=>{
    
    return (
        <div className="pb-4">
            <div className="text-4xl text-mine-shaft-100 text-center">Trusted by <span className="text-bright-sun-400">1000+</span> companies</div>
            <Marquee pauseOnHover>
    {companies.map((company, index)=><div key={index} className="w-28 m-4 p-2 hover:bg-mine-shaft-900 rounded-lg cursor-pointer"><img src={`./Companies/${company}.png`} alt={company}/></div>)}
</Marquee>
        </div>
    )
}
export default Companies;