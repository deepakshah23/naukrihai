import { Avatar, Rating } from "@mantine/core";
import { testimonials } from "../Data/Data";

const Testinomials=()=>{
    return(
        <div className="pb-4 ml-10 mt-14 ">
        <div className="text-3xl text-mine-shaft-100 text-center mb-5">What <span className="text-bright-sun-400">Users</span> say about us?</div>

        <div className="flex ">
        {testimonials.map((user,index)=><div key={index} className="m-6 w-[20%] p-4 border rounded-lg border-bright-sun-400 text-mine-shaft-200 backdrop-blur-md ">
                <div className="flex  mb-4">
                <div><Avatar src="avatar.png" alt="it's me"/></div>
                <div className="ml-5">
                <div>{user.name}</div>
                <div><Rating defaultValue={user.rating} readOnly /></div>
                </div>
                </div>
                <div>
                    {user.testimonial}
                </div>
                </div> )}
        </div>
        </div>
    )
}
export default Testinomials;