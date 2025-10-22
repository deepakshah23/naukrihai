import { IconAsset } from "@tabler/icons-react";
import SignUp from "../SignUpLogin/SignUp";
import Login from "../SignUpLogin/Login";
import { useLocation } from "react-router-dom";

const SignUpPage=()=>{
    const location=useLocation();

    return(
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins'] overflow-hidden">
           <div className={`w-[100vw] h-[100vh] flex [&>*]:flex-shrink-0  ${location.pathname=="/signup"&&"-translate-x-[50%] duration-700"} duration-700 ease-in`}>
           <Login/>
<div className={`w-1/2 h-full transition-all duration-700 ease-in ${location.pathname=="/login"?"rounded-l-[30%]":'rounded-r-[30%]'}

bg-mine-shaft-900 flex flex-col gap-2 justify-center items-center `}>
    <div className="flex gap-5 items-center text-bright-sun-400 ">
        <IconAsset className="h-16 w-16 " stroke={2}/>
        <div className="text-6xl font-semibold">NaukriHai</div>
    </div>
    <div className="text-2xl font-semibold text-mine-shaft-200">Find that Made For You</div>
</div>

           <SignUp/>
           </div>
    </div>
    )
}
export default SignUpPage;