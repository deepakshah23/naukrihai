import { Avatar } from "@mantine/core";
import {work} from '../Data/Data'

const Work=()=>{
    return(
        <div className="pb-4 ml-10 mt-14 ">
        <div className="text-3xl text-mine-shaft-100 text-center">How Its <span className="text-bright-sun-400">Work</span></div> 
        <div className="text-center text-mine-shaft-300 text-xl mt-2 pb-5">Effortlessly navigate through the process and land your dream job</div >
        <div className=" flex  items-center mt-10">
            <div className="relative w-[40%]">
                <img src="/Working/Girl.png" alt="girl"  />
                <div className="flex-col  text-center w-[25%] p-2 border rounded-lg border-bright-sun-400 text-mine-shaft-200 backdrop-blur-md absolute top-[23%] right-[10%]">
                <div><Avatar src="avatar1.png" alt="it's me" className="mx-auto my-2"/></div>
                <div>Complete Your Profile</div>
                <div>70% Completed</div>
                </div>
            </div>
            <div className="mx-auto">
            
        {work.map((wrk,index)=><div key={index} className="flex m-10">
            
            <img src={`./Working/${wrk.name}.png`} alt={wrk.name}  className="p-2 bg-bright-sun-400 rounded-full w-14 h-14"/>
            <div className="ml-4 text-mine-shaft-200">
            <div className="text-lg font-bold tracking-wide">{wrk.name}</div>
            <div>{wrk.desc}</div>
            </div>
            
        </div>)}
        </div>
        </div>

        
        
         </div>
    )
}
export default Work;