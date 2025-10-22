import { Link } from "react-router-dom";
import JobDesc from "../JobDesc/JobDesc";
import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";

const JobDescPage=()=>{
    return(
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins']">
            <Link to='/Find-Jobs'><Button variant="light" leftSection={<IconArrowLeft/>} color="brightSun.4"  className="border m-4 "  >Back</Button>
            </Link>
        <JobDesc/>
        </div>
    )
}
export default JobDescPage;