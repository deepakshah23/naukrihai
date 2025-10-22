
import SelectInput from "../PostJob/SelectInput";
import {fields} from "../Data/PostJob"
import { Button, TagsInput } from "@mantine/core";
import TextEditor from "../PostJob/TextEditor";

const PostJobPage=()=>{
    return(
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins']">
           <div className="flex p-4  flex-wrap justify-center items ">
            {fields.map((field, index)=><div key={index} className="w-2/5 mr-8 my-6"><SelectInput post={field} /></div>)}
            <div className="w-[83.5%] pr-5 ">
            <TagsInput label="Skills" className='[&_input]:font-medium' placeholder="Enter Skills" defaultValue={['React']} 
            withAsterisk splitChars={[',', ' ', '|']} clearable />
            <div className="mt-6 [&_button[data-active='true']]:!text-bright-sun-400 [&_button[data-active='true']]:!bg-bright-sun-400/20">
                <div className="text-sm m-1 " >Add Job Description <span className="text-red-600">*</span></div>
            <TextEditor/>
            </div>
            <div><Button variant="light"  color="brightSun.4"  className="border m-4"  >Post Job</Button>
            <Button variant="outline"  color="brightSun.4"  className="border m-4"  >Save As Draft</Button>
            </div>
            </div>
            </div> 
        </div>
    )
}
export default PostJobPage;