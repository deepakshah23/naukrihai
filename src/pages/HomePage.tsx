
import DreamJob from "../LandingPage/DreamJob";
import Companies from "../LandingPage/Companies";

import JobCategories from "../LandingPage/JobCategories";
import Work from "../LandingPage/Work";
import Testinomials from "../LandingPage/Testinomials";
import Suscribe from "../LandingPage/Suscribe";


const HomePage=()=>{
    return(
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] pb-20">
            <DreamJob/>
            <Companies/>
            <JobCategories/>
            <Work/>
            <Testinomials/>
            <Suscribe/>  
        </div>
    )
}
export default HomePage;