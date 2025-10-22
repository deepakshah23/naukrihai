
import TalentCard from "../FindTalent/TalentCard";
import { talents } from "../Data/TalentData";



const CompanyEmployeeSection=()=>{
    
    
    return (
<div className="flex flex-wrap mt-10 justify-around ">
        <TalentCard talent={talents} width='45%'/>
    
    </div>
    )
}
export default CompanyEmployeeSection;