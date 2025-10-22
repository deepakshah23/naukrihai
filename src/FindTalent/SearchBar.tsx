import { Avatar, Divider, RangeSlider } from "@mantine/core";
import { searchFields } from "../Data/TalentData.tsx";

import { useState } from "react";
import MultiInput from "../findJob/multiselect.tsx";

const SearchBar=()=>{
    const [value, setValue] = useState<[number, number]>([0, 100]);
    return (
        <div className="flex p-4">
            <div className=" flex w-1/5 items-center gap-2">
            <Avatar alt="it's me" color='brightSun.3'/> Talent Name
            </div>
            { 
            searchFields.map((data,index)=><> 
            <div className="w-1/5" key={index}>
            <MultiInput {...data}  /> 
            </div>
            <Divider size="xs" orientation="vertical" mr='xs'  /> 
        </>) }
       
         <div className="w-1/5 my-auto [&_.mantine-Slider-label]:!translate-y-10 ">
         <div className="flex justify-between text-sm">
            <div>Salary</div>
            <div>&#8377; {value[0]}LPA - &#8377; {value[1]}LPA</div>
         </div>
         <RangeSlider value={value} onChange={setValue} size='xs'  color="brightSun.4"  />
         </div>
        </div>
    )
}
export default SearchBar;