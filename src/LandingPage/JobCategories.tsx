import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import {jobCategory} from '../Data/Data'
import { Carousel } from '@mantine/carousel';

const JobCategories=()=>{
    return (
        <div className="pb-4 ml-10 mt-10 ">
          <div className="text-3xl text-mine-shaft-100 text-center">Browse <span className="text-bright-sun-400">Job</span> category</div> 
          <div className="text-center text-mine-shaft-300 text-xl mt-2 pb-5">Explore diverse job opportunities talilor to yur skills. Start your career journy today!</div> 
          <Carousel
      slideSize={{ base: '100%', sm: '50%', md: '33.333333%' }}
      slideGap={{ base: 0, sm: 'md' }}
      loop
      align="start"
      className='[&_button]:!bg-bright-sun-400 [&_button]:!border-none [&_button]:hover:opacity-75 [&_button]:opacity-0 hover:[&_button]:opacity-100'
      nextControlIcon={<IconArrowRight className='h-4 w-4' />}
      previousControlIcon={<IconArrowLeft className='h-4 w-4' />}
      
    >
          {jobCategory.map((job,index)=><Carousel.Slide key={index} >
            <div className="border rounded-lg  border-bright-sun-400 h-[90%] mx-6 mt-5  hover:shadow-md hover:shadow-bright-sun-200 hover:-translate-y-1 hover:scale-105 cursor-pointer " >
            <div className="p-2 w-10 bg-bright-sun-300 rounded-full mx-auto my-4">
                <img src={`./Category/${job.name}.png`} alt={job.name} /></div>
                <div className="text-2xl text-mine-shaft-100 text-center m-2">{job.name}</div>
                <div className="text-xl text-mine-shaft-300 text-center m-2">{job.desc}</div>
                <div className="text-2xl mb-4 text-bright-sun-300 text-center">{job.jobs}+ new job posted</div>
          </div></Carousel.Slide>)}</Carousel>
          
        </div>
    )
}
export default JobCategories;