import JobHistory from "../JobHistory/JobHistory";

const JobHistoryPage=()=>{
    return(
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins']">
            <div className="p-4 text-xl font-semibold">Job History</div>
         <JobHistory/>
        
    </div>
    )
}
export default JobHistoryPage;