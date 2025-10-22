import { Divider } from "@mantine/core";
import Sort from "../findJob/Sort";
import TalentCard from "./TalentCard";
import { talents } from "../Data/TalentData";



const Talent=()=>{
    return (
<div className="px-5">
<Divider my="md" />
    <div className="flex justify-between ">
        <div className="text-3xl text-mine-shaft-100">Talents</div>
        <Sort/>
    </div>
    <div className="flex flex-wrap justify-evenly p-4 mt-4">
        <TalentCard talent={talents} width='30%' />
        </div>
</div>
    )
}
export default Talent;