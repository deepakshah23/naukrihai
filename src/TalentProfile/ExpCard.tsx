import { profile } from "../Data/TalentData"; 
const ExpCard=()=>{
    return (
        <div>
                <div className="text-2xl font-bold mb-10">Experiences</div>
                {profile.experience.map((exp:any,index:any)=><div><div className="flex justify-around  mt-10" key={index}>
                    <div className="w-14 bg-mine-shaft-800 p-2 rounded-lg"><img src={`./Icons/${exp.company}.png`} alt="" /></div>
                    <div  className="w-[75%]">
                        <div>{exp.title}</div>
                        <div className="flex text-xs justify-start"> 
                            <div className="mr-2">{exp.company}</div>
                             <div>&bull; {exp.location} </div>
                        </div>
                    </div>
                    <div className="cursor-pointer">{exp.startDate}- {exp.endDate}</div>
            </div>
            <div className="mt-2">
            {exp.description}
         </div>
         </div>
        )}
                
            
            </div>
    )
}
export default ExpCard;