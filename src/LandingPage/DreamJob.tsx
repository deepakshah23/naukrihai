import { Avatar, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

const DreamJob=()=>{
    return (
        <div className="flex gap-1 mx-6  text-mine-shaft-100  ">
            <div className="flex justify-center  flex-col ml-8 ">
               <div className="  font-bold  text-8xl leading-tight ">Find your <span className="text-bright-sun-400"> dream job</span> with us</div>
               <div className="text-xl mt-3 text-mine-shaft-400">Good life begins with a god company. Start explore thousands of jobs  in one place.</div>
              
               <div className='flex mt-10'>
               <TextInput label="Job Title" placeholder="Software developer" className='mr-4  bg-mine-shaft-900 p-2 rounded-lg '/>
               <TextInput label="Job Type" placeholder="Full Time" className='mr-4  bg-mine-shaft-900 p-2 rounded-lg'  />
               <div className='w-20 h-20 bg-bright-sun-400 rounded-md hover:bg-bright-sun-500 cursor-pointer  '><IconSearch stroke={2} className='size-16 m-2' /></div>
               </div>
            </div>
            
            <div className="w-[60%] flex justify-center items-center relative "> 
                <img src="/Boy.png" alt="Boy..." />
                <div className='absolute  p-3 rounded backdrop-blur-md border -right-1 top-[50%]'>
     <div className='text-mine-shaft-100'>+10k Got Job</div>
                <Avatar.Group>
      <Avatar src="avatar.png" />
      <Avatar src="avatar1.png" />
      <Avatar src="avatar2.png" />
      <Avatar>+9k</Avatar>
    </Avatar.Group>
                </div>
                <div className='absolute  p-3 rounded backdrop-blur-md -left-[18%] top-[36%] border'>
                <div className='flex'>
                <div className='p-2 bg-mine-shaft-900 rounded-lg'>
                <img src="./Icons/Google.png" alt="Google" className='w-10 h-10' />
                </div>
                <div className='m-auto pl-2 '>
                <div className='text-mine-shaft-100'>Software Engineer</div>
                <div className='text-mine-shaft-200 text-xs'>New york</div>
                </div>
                </div>
                <div className='text-mine-shaft-300 mt-2'>
                    <span className='mr-5'>1 day ago</span>
                    <span>+100 applicants</span>
                </div>
                <div>

                </div>
                </div>

            </div>
        </div>
    )
}
export default DreamJob;