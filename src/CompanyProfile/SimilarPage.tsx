import { ActionIcon } from "@mantine/core";
import { IconExternalLink } from "@tabler/icons-react";
import { similar } from "../Data/Company";

const SimilarPage=()=>{
    return(

       <>
       <div className="text-xl font-semibold ">Similar Companies</div>
       {similar.map((post,index)=> <div className="flex justify-between  my-2 items-center mx-2  p-2 bg-mine-shaft-700 rounded-xl" key={index}>
        <div className="w-10 bg-mine-shaft-800 p-2 rounded-lg"><img src={`/Icons/${post.name}.png`} alt={post.name}/></div>
        <div  className="w-[70%]">
            <div>{post.name}</div> 
             <div>{post.employees} employees</div>
        </div>
        <ActionIcon
      component="a"
      href={`https://${post.name}.com`}
    
      target="_blank"
      size="xl"
      aria-label="Open in a new tab"
    //   onClick={(event) => event.preventDefault()}
    >
      <IconExternalLink />
    </ActionIcon>

            </div>)}
       </>
       
    
    )
}
export default SimilarPage;