import { IconAsset } from "@tabler/icons-react";
import { footerLinks } from "../Data/Data";
import { useLocation } from "react-router-dom";

const Footer=()=>{
    const location=useLocation();
    return(
        (location.pathname!="/signup" && location.pathname!="/login")&& <div className=" pt-10 bg-mine-shaft-900  ">
            <div className="flex   justify-evenly  text-mine-shaft-200 pb-6">
            <div className=" w-[25%]">
                <div className=" text-bright-sun-400 font-bold flex gap-2 mb-4 cursor-pointer"><IconAsset className="h-8 w-8 " stroke={1}/>
                <div className="text-1.5xl font-semibold">NaukriHai</div></div>
                <div className="text-mine-shaft-400">Job portal with the user profile, skill updates, certification, work experience and admin job positing.</div>
            </div>



           {footerLinks.map((footer,index)=><div key={index}>
            <div className=" text-black font-bold mb-4">{footer.title}</div>
                {footer.links.map((link,index)=><div className="hover:text-bright-sun-400 cursor-pointer" key={index}>{link}</div>)}    
           </div>)} 
            
        </div>
        <div className="text-mine-shaft-300  text-center  pb-6 cursor-pointer pt-4 bg-mine-shaft-800 ">&copy; NaukriHai @ 2024 All Rights Reserved.</div>
        </div>
    )
}
export default Footer;