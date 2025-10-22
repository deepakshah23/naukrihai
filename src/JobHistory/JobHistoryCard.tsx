import { Button, Divider } from "@mantine/core";
import {jobList} from "../Data/JobsData"
import { IconBookmark, IconBookmarkFilled, IconCalendarMonth, IconClock } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const  JobHistoryCard=(props:any)=>{
    return (
<div className="flex flex-wrap justify-evenly p-4">
        {jobList.map((post,index)=>(index<6 &&
            <div  className="w-[30%] border border-bright-sun-400 mt-6 p-2 rounded-xl bg-mine-shaft-900 transition ease-in-out delay-110  hover:border-2 hover:border-bright-sun-500 hover:scale:120 hover:-translate-y-1 hover:scale-105 duration-300 " key={index}>
                <Link to='/company-page' className="flex justify-around mb-4 mt-2">
                    <div className="w-[10%] bg-mine-shaft-800 p-2 rounded-lg"><img src={`/Icons/${post.company}.png`} alt={post.company} /></div>
                    <div  className="w-[65%]">
                        <div>{post.jobTitle}</div>
                        <div className="flex text-xs justify-start"> 
                            <div className="mr-2">{post.company}</div>
                             <div>&bull; {post.applicants} Applicants</div>
                        </div>
                    </div>
                    

                 {props.saved?
                 <div className="hover:bg-mine-shaft-700 p-2 rounded-full text-bright-sun-400"><IconBookmarkFilled/></div>:
                 <div className="hover:bg-mine-shaft-700 p-2 rounded-full hover:text-bright-sun-400"><IconBookmark/></div>
                 }

    </Link>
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
        <div className="flex gap-2"><IconClock/>{props.applied && "Applied"} {props.offered && "Interviewed "}{post.postedDaysAgo} Days ago</div>
    </div>
    {(props.offered || props.Interviewing)&&<Divider my="md" color="mineShaft.7"/>}
    {props.offered && <>
    <div className="flex gap-2 ">
        <Button variant="light"  color="brightSun.4"    fullWidth>Accept</Button>
                    <Button variant="outline"  color="brightSun.4"   fullWidth>Reject</Button>
    </div>
    </>}

    {props.Interviewing && <div className="flex gap-2"><IconCalendarMonth/> Interview : August 23, 2024 At 10:00 AM</div>}
    </div>))}
    
</div>
    )
}
export default JobHistoryCard;