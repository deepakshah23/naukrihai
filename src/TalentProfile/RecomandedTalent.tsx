import { Button, Divider } from "@mantine/core";
import {IconHeart, IconMapPin } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { talents } from "../Data/TalentData";


const RecomandedTalent=()=>{
    
    
    return (
<div className="flex-col flex-wrap items-center">
    <div className="text-2xl font-bold mb-4">Recomanded Talents</div>
        {talents.map((post,index)=>(index>4 &&
            <div className="w-[92%] border p-2 mb-6 mx-2 rounded-xl bg-mine-shaft-900 transition ease-in-out delay-110 border-bright-sun-400 hover:scale:120 hover:-translate-y-1 hover:scale-105 duration-300 cursor-pointer hover:border-2 hover:border-bright-sun-500" key={index}>
                <div className="flex justify-around mb-4 mt-2">
                    <div className="w-[10%] bg-mine-shaft-800 p-1 rounded-full"><img src={`${post.image}.png`} alt={post.name} className="rounded-full" /></div>
                    <div  className="w-[65%]">
                        <div>{post.name}</div>
                        <div className="flex text-xs justify-start"> 
                            <div className="mr-2">{post.role}</div>
                             <div>&bull; {post.company}</div>
                        </div>
                    </div>
                    <div className="hover:bg-mine-shaft-700 p-2 rounded-full hover:text-bright-sun-400"><IconHeart/></div>
    </div>
    <div className="flex justify-start mb-4 p-2  text-bright-sun-400">
        {post.topSkills.map((skills:any,index:any)=><div className="bg-mine-shaft-800 rounded-lg p-1.5  mr-4" key={index}>{skills}</div>)}
        
    </div>
    <div className="line-clamp-2">
        {post.about}
    </div>
    <Divider my="md" color="mineShaft.7"/>
    <div className="flex justify-between px-2">
        <div>{post.expectedCtc}</div>
        <div className="flex gap-2"><IconMapPin/> {post.location}</div>
    </div>
    <Divider my="md"  color="mineShaft.7"/>
    <div className="flex [&>*]:w-1/2 [&>*]:p-1">
        <Link to='/talent-profile'><Button variant="outline" color="brightSun.4"  className="border"  fullWidth>Profile</Button>
    </Link>
        <div><Button variant="light" color="brightSun.4" fullWidth>Message</Button>
    </div>
    </div>
            </div>
        ))}
    
    </div>
    )
}
export default RecomandedTalent;