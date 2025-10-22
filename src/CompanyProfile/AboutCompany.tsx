import { Avatar, Divider, Tabs } from "@mantine/core";
import {  IconMapPin } from "@tabler/icons-react";
import SimilarPage from "./SimilarPage";
import { companyData } from "../Data/Company";
import AboutSection from "./AboutSection";
import CompanyJobSection from "./CompanyJobSection";
import CompanyEmployeeSection from "./CompanyEmployeeSection";




const AboutComapny=()=>{
    
    return(
        <div className="flex">
        <div className="w-2/3 relative mx-4 pb-8">
        <img src="./Profile/banner.jpg" alt="banner" className="rounded-t-2xl" />
        <img src="./Icons/Google.png" alt="profile-image"  className="rounded-xl  bg-mine-shaft-800  w-[10%] absolute top-36 ml-2 "/>
        <div className="mt-14 mx-2">
        <div className="flex justify-between">
        <div className="font-semibold text-2xl">Google</div>
       
        <Avatar.Group>
      <Avatar src="avatar.png" />
      <Avatar src="avatar1.png" />
      <Avatar src="avatar2.png" />
      <Avatar>+10k</Avatar>
    </Avatar.Group>
        </div>
        
        <div>
            
            <div className="flex gap-1"> 
            <IconMapPin stroke={1.5} /> 
            <div>New York, United State</div>
            </div>
            <Divider my="md" color="mineShaft.7"/>

    <div>
            <Tabs variant="outline" defaultValue="About">
                <Tabs.List>
                <Tabs.Tab value="About" >About</Tabs.Tab>
                <Tabs.Tab value="Jobs" >Jobs</Tabs.Tab>
                <Tabs.Tab value="Employees" >Employees</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="About"> <AboutSection {...companyData}/></Tabs.Panel>

            <Tabs.Panel value="Jobs">
             <CompanyJobSection/>
             </Tabs.Panel>

            <Tabs.Panel value="Employees">
            <CompanyEmployeeSection />
            </Tabs.Panel>
    </Tabs>
    </div>
        </div>
        </div>
        </div>
        <div className="w-1/3 ">
        <SimilarPage/>
        </div>
        </div>
    )
}
export default AboutComapny;