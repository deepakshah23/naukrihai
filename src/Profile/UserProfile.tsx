import { Divider } from "@mantine/core";
import { IconBriefcase, IconMapPin, IconPencil } from "@tabler/icons-react";

import { profile } from "../Data/TalentData";
import ExpCard from "../TalentProfile/ExpCard";

const UserProfile=()=>{
    return(
        <div className="flex mx-auto w-2/3 pt-6 ">
        <div className=" relative mx-4 pb-8 ">
        <img src="./Profile/banner.jpg" alt="banner" className="rounded-t-2xl" />
        <img src="/avatar.png" alt="profile-image"  className="rounded-full  border-8 border-mine-shaft-800  w-[20%] absolute top-12 ml-2 "/>
        <div className="pt-14 px-2 pb-6 bg-mine-shaft-900 rounded-b-lg">
        <div className="flex justify-between">
        <div className="font-bold text-2xl">{profile.name}</div>
        <div className="mr-10 hover:text-bright-sun-400"><IconPencil width='30' height='30' /></div>
        </div>
        <div >
            <div className="flex gap-2">
            <IconBriefcase stroke={1.5} />
                <div>{profile.role}</div>
                <div>&bull; {profile.company}</div>
            </div>
            <div className="flex gap-1"> 
            <IconMapPin stroke={1.5} /> 
            <div>{profile.location}</div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">About</div>
                <div>{profile.about}</div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">Skills</div>
                <div className="flex flex-wrap text-bright-sun-400">
                    {profile.skills.map((skill:any, index:any)=><div className="p-2 bg-mine-shaft-700 m-2 rounded-2xl" key={index}>{skill}</div>)}
                </div>
            </div>
            <Divider my="md" color="mineShaft.7"/>
            <ExpCard />
            <Divider my="md" color="mineShaft.7"/>
            <div>
                <div className="text-2xl font-bold mb-6">Certification</div>
                    {profile.certifications.map((certificate:any, index:any)=>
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
        </div>
    )
}
export default UserProfile;