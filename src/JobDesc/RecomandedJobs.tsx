import { Divider } from "@mantine/core";
import {IconBookmark, IconClock} from "@tabler/icons-react";
import { Link } from "react-router-dom";

import { jobList } from "../Data/JobsData";


const RecomandedJobs=()=>{
    
    
    return (
<div className="flex-col flex-wrap items-center justify-center ">
    <div className="text-2xl font-bold mb-4">Recomanded Jobs</div>
    {jobList.map((post,index)=>(index<4 &&
           <div className="w-[90%] border p-2 mb-6 mx-2 rounded-xl bg-mine-shaft-900 transition ease-in-out delay-110 border-bright-sun-400 hover:scale:120 hover:-translate-y-1 hover:scale-105 duration-300 cursor-pointer hover:border-2 hover:border-bright-sun-500" key={index}>
                <Link to='/company-page'>
                <div className="flex justify-around mb-4 mt-2">
                    <div className="w-[10%] bg-mine-shaft-800 p-2 rounded-lg"><img src={`/Icons/${post.company}.png`} alt={post.company} /></div>
                    <div  className="w-[65%]">
                        <div>{post.jobTitle}</div>
                        <div className="flex text-xs justify-start"> 
                            <div className="mr-2">{post.company}</div>
                             <div>&bull; {post.applicants} Applicants</div>
                        </div>
                    </div>
                    <div className="hover:bg-mine-shaft-700 p-2 rounded-full hover:text-bright-sun-400"><IconBookmark/></div>
    </div>
    <div className="flex justify-start mb-4 p-2 text-bright-sun-400">
        <div className="bg-mine-shaft-800 rounded-lg p-1.5  mr-6">{post.experience}</div>
        <div className="bg-mine-shaft-800 rounded-lg p-1.5  mr-6">{post.jobType}</div>
        <div className="bg-mine-shaft-800 rounded-lg p-1.5  mr-6">{post.location}</div>
    </div>
    <div className="line-clamp-2">
        {post.description}
    </div>
    <Divider my="md" color="mineShaft.7"/>
    <div className="flex justify-between px-2">
        <div>&#8377; {post.package}</div>
        <div className="flex gap-2"><IconClock/> {post.postedDaysAgo} Days ago</div>
    </div></Link>
            </div>
            
            
        ))}
    
    </div>
    )
}
export default RecomandedJobs;