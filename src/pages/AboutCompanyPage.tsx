import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import {  useNavigate } from "react-router-dom";
import AboutComapny from "../CompanyProfile/AboutCompany";

const AboutCompanyPage=()=>{
    const navigate=useNavigate()
    return (
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins']">
        <Button variant="light" leftSection={<IconArrowLeft/>} color="brightSun.4"  className="border m-4"  onClick={()=>navigate(-1)}>Back</Button>
       
    <AboutComapny/>
    </div>
    )

}
export default AboutCompanyPage;