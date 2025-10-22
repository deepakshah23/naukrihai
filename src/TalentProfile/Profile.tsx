import { Button, Divider } from "@mantine/core";
import { IconBriefcase, IconMapPin } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import ExpCard from "./ExpCard";
import RecomandedTalent from "./RecomandedTalent";

const Profile=(props:any)=>{
    return(
        <div className="flex">
        <div className="w-2/3 relative mx-4 pb-8 ">
        <img src="./Profile/banner.jpg" alt="banner" className="rounded-t-2xl" />
        <img src="/avatar.png" alt="profile-image"  className="rounded-full  border-8 border-mine-shaft-800  w-[20%] absolute top-12 ml-2 "/>
        <div className="mt-14 mx-2">
        <div className="flex justify-between">
        <div className="font-bold text-2xl">{props.name}</div>
        <Link to='/Messsage'><Button variant="light"  color="brightSun.4"  className="border">Message</Button>
        </Link>
        </div>
        <div>
            <div className="flex gap-2">
            <IconBriefcase stroke={1.5} />
                <div>{props.role}</div>
                <div>&bull; {props.company}</div>
            </div>
            <div className="flex gap-1"> 
            <IconMapPin stroke={1.5} /> 
            <div>{props.location}</div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">About</div>
                <div>{props.about}</div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">Skills</div>
                <div className="flex flex-wrap text-bright-sun-400">
                    {props.skills.map((skill:any, index:any)=><div className="p-2 bg-mine-shaft-700 m-2 rounded-2xl" key={index}>{skill}</div>)}
                </div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <ExpCard />
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">Certification</div>
                    {props.certifications.map((certificate:any, index:any)=>
                <div className="flex justify-around mt-6">
                      <div className="w-14 bg-mine-shaft-800 p-2 rounded-lg" key={index}><img src={`./Icons/${certificate.issuer}.png`} alt="" /></div>
                    <div  className="w-[75%]">
                        <div>{certificate.name}</div>
                        <div className="mr-2 text-xs">{certificate.issuer}</div>  
                    </div>
                    <div className="text-right">
                    <div className="cursor-pointer">{certificate.issueDate}</div>
                    <div className="cursor-pointer">Id: {certificate.certificateId}</div>
            </div>  
                    </div>
                    )}
                   
                
            <div className="mt-4">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore, accusamus obcaecati? Praesentium autem similique possimus veniam expedita illo fugiat nostrum, optio dolor sint qui inventore, harum, reprehenderit distinctio pariatur earum?
            </div>
            </div>
        </div>
        

        </div>

        </div>
        <div className="w-1/3 ">
        <RecomandedTalent/>
        </div>
        </div>
    )
}
export default Profile;