import { Avatar, Indicator } from "@mantine/core";
import { IconAsset, IconBell, } from "@tabler/icons-react";
import NavLink from "./NavLink";
import { Link, useLocation } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const Header=()=>{
    const location=useLocation();
return (
    (location.pathname!="/signup" && location.pathname!="/login") && <div className="w-full bg-mine-shaft-950 px-6 text-white h-20 flex justify-between items-center">

        <Link to="/" className="flex gap-2 items-center text-bright-sun-400"><IconAsset className="h-8 w-8 " stroke={1}/>
            <div className="text-1.5xl font-semibold">NaukriHai</div></Link> 
       <NavLink/>
        <div className="flex gap-3 items-center">
            <Link to='/profile' className="flex gap-2 items-center">
                <div>Deepak</div>
                <Avatar src="avatar.png" alt="it's me" />
            </Link>

            <ProfileMenu/>


            <Indicator color="brightSun.4" size={7} offset={6} processing>
            <IconBell width='35' height='35' className="p-1 rounded-full bg-mine-shaft-900" stroke={1.5}/>
            </Indicator>
        </div>
    </div>
)
}
export default Header;