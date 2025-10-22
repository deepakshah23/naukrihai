import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import Profile from "../TalentProfile/Profile";
import { profile } from "../Data/TalentData";

const TalentProfilePage=()=>{
return (
    <div >
        <Link to='/Find-Talent'><Button variant="light" leftSection={<IconArrowLeft/>} color="brightSun.4"  className="border m-4"  >Back</Button>
        </Link>
        <Profile {...profile}/>
    </div>
)
}
export default TalentProfilePage;