

const PostedJobCard=(props:any)=>{
    return(

           <div className="p-2 bg-mine-shaft-700 rounded-lg mt-2   border-l-4 border-bright-sun-400"> 
                <div>{props.jobTitle}</div>
                <div>{props.location}</div>
                <div>{props.postedDaysAgo} days ago</div>
            </div>
           
    )
}
export default PostedJobCard;