import { Button, Divider, FileInput, LoadingOverlay, Notification, rem, Textarea, TextInput } from "@mantine/core";
import {  IconArrowLeft, IconCheck, IconPaperclip } from "@tabler/icons-react";
import { useState } from "react";
import {  useNavigate } from "react-router-dom";

const JobApplication=()=>{
    const navigate= useNavigate()
    const[preview, setPreview]=useState(false);
    const [sec, setSec]=useState(5)
    const [submit, setSubmit]=useState(false)
    const handlePreview=()=>{
        setPreview(!preview)
        if (!preview) {
            window.scrollTo({top:0,behavior:"smooth" });
        }
    }
    const handleSubmit=()=>{
    setSubmit(true)
    let x=5;
    setInterval(()=>{
        x--;
        setSec(x)
        if(x==0){
            navigate("/Find-Jobs")
            window.scrollTo({top:0,behavior:"smooth" });
        }
    },1000)
    }
    return(
        
            <>
            <LoadingOverlay className="!fixed"
            visible={submit}
            zIndex={1000}
            overlayProps={{ radius: 'sm', blur: 2 }}
            loaderProps={{ color: 'brightSun.4', type: 'bars' }}
          />
        <div className=" bg-mine-shaft-950 min-h-[100vh] font-['poppins']">
            <Button variant="light" leftSection={<IconArrowLeft/>} color="brightSun.4" onClick={()=>navigate(-1)} className="border m-4"  >Back</Button>
           
        <div className="w-2/3 mx-auto ">
             <div className="flex justify-start mb-4 mt-2 items-center mx-2 ">
                    <div className="w-16 bg-mine-shaft-800 p-2 rounded-lg mr-4"><img src={`/Icons/Google.png`} alt='google' /></div>
                    <div  className="w-[80%]">
                        <div>Software Engineering</div>
                        <div className="flex text-xs justify-start"> 
                            <div className="mr-2">Google</div>
                            <div className="mr-2">3 days ago</div>
                             <div>&bull; 48 Applicants</div>
                        </div>
                    </div>
                    
                        </div>
            <Divider size="xs" mx='md'  />
            <div className="">
                <div className=" text-xl font-bold m-4">Submit Your Application</div>
                <div className=" flex  flex-wrap  m-4 justify-between ">
                <TextInput withAsterisk label="Full Name" placeholder="Enter name"  className="w-[45%] mb-4"  disabled={preview} />
                <TextInput withAsterisk label="Text input" placeholder="Enter email"  className="w-[45%] mb-4" disabled={preview} />
                <TextInput withAsterisk label="Phone Number" placeholder="Enter Phone Number"  className="w-[45%] mb-4" disabled={preview} />
                <TextInput withAsterisk label="Personal Website" placeholder="Enter URL"  className="w-[45%] mb-4" disabled={preview}/>
                <FileInput withAsterisk label="Attach your CV" leftSection={<IconPaperclip/>} placeholder="Your CV" className="w-[100%] mb-4" disabled={preview} />
                <Textarea label="Cover Letter" withAsterisk placeholder="Brief about you" autosize className="w-[100%] mb-4" minRows={3} disabled={preview}/>
                </div>
            </div>
            {preview?<div className="flex gap-4">
           <Button variant="outline"  color="brightSun.4" onClick={()=>handlePreview()} fullWidth >Edit</Button>
            
           <Button variant="light"  color="brightSun.4"  fullWidth className="mb-4" onClick={()=>handleSubmit()}>Submit</Button>
            
            </div>:<Button variant="light"  color="brightSun.4" fullWidth onClick={()=>handlePreview()}>Preview</Button>}
                
     {submit&& <Notification  withCloseButton={false} icon={<IconCheck style={{ width: rem(20), height: rem(20) }} />} color="teal" title="Application Submitted!" mt="md" className="!top-0 left-[35%] !fixed " style={{ zIndex: 1001 }} >
       You are redirecting to find Jobs page in {sec} Seconds.
      </Notification>}
        </div>
        </div>
        </>
    )
}
export default JobApplication;