import { Divider } from "@mantine/core";
import Sort from "./Sort";
import JobCard from "./JobCard";

const Job=()=>{
    return (
<div className="px-5">
<Divider my="md" />
    <div className="flex justify-between ">
        <div className="text-3xl text-mine-shaft-100">Recomanded Jobs</div>
        <Sort/>
    </div>
        <JobCard/>
</div>
    )
}
export default Job;