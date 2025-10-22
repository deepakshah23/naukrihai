import { Button, Divider } from "@mantine/core";
import { IconBookmark } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { companyData } from "../Data/Company";
import RecomandedJobs from "./RecomandedJobs";
import { card, skills, desc } from "../Data/JobDescData";
import DOMPurify from "dompurify";

const JobDesc = (props: any) => {
  const clean = DOMPurify.sanitize(desc);

  return (
    <div className="flex my-4 ">
      <div
        className={`${
          props.edit != "edit" && "w-2/3"
        }  mx-4 pb-8 bg-mine-shaft-900 text-mine-shaft-300  rounded-t-lg`}
      >
        <div className="flex justify-between  my-2 items-center mx-2">
          <div className="w-16 bg-mine-shaft-800 p-2 rounded-lg">
            <img src={`/Icons/${companyData.Name}.png`} alt="google" />
          </div>
          <div className="w-[80%]">
            <div>Software Engineering</div>
            <div className="flex text-xs justify-start">
              <div className="mr-2">Google</div>
              <div className="mr-2">3 days ago</div>
              <div>&bull; 48 Applicants</div>
            </div>
          </div>
          {props.edit == "edit" ? (
            <div className="text-center">
              {/* <div className="my-2">
                <Link to="/job-application">
                  <Button variant="light" color="brightSun.4">
                    Edit
                  </Button>
                </Link>
              </div> */}
              <div>
                <Link to="/job-application">
                  <Button variant="outline" color="brightSun.8" size="md">
                    Apply
                  </Button>
                </Link>
              </div>{" "}
            </div>
          ) : (
            <div>
              <div className="hover:bg-mine-shaft-700 p-2 rounded-full hover:text-bright-sun-400 w-10 m-1  place-self-end">
                <IconBookmark />
              </div>
              <Link to="/job-application">
                <Button variant="outline" color="brightSun.4">
                  Apply
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="mt-10 mx-2">
          <Divider my="xs" color="mineShaft.7" />

          <div>
            <div className="text-2xl font-bold mb-6">Job Descriptions</div>

            <div className="flex gap-3 justify-evenly">
              {card.map((data, index) => (
                <div key={index} className=" p-2 text-center">
                  <div className="mx-auto text-bright-sun-400 w-6 mb-1">
                    {<data.icon />}
                  </div>
                  <div className="text-sm text-mine-shaft-500">{data.name}</div>
                  <div className=" text-mine-shaft-200">{data.value}</div>
                </div>
              ))}
            </div>
            <div className=" mt-6 mb-2 text-lg text-mine-shaft-100 ">
              Skills Required :{" "}
            </div>
            <div className="flex flex-wrap text-mine-shaft-200">
              {skills.map((skill, index) => (
                <div className="m-2  " key={index}>
                  {skill}
                </div>
              ))}
            </div>
            <div
              className="mt-4 [&_h4]:text-xl [&_h4]:my-4 [&_h4]:text-mine-shaft-100 [&_h4]:font-semibold [&_p]:text-justify [&_li]:ml-4"
              dangerouslySetInnerHTML={{ __html: clean }}
            />

            <Divider my="md" color="mineShaft.7" />

            <div className="flex justify-between  my-2 items-center mx-2">
              <div className="w-16 bg-mine-shaft-800 p-2 rounded-lg">
                <img src={`/Icons/${companyData.Name}.png`} alt="google" />
              </div>
              <div className="w-[80%]">
                <div>Software Engineering</div>
                <div className="flex text-xs justify-start">
                  <div className="mr-2">Google</div>
                  <div className="mr-2">3 days ago</div>
                  <div>&bull; 48 Applicants</div>
                </div>
              </div>
              <div>
                <div className="hover:bg-mine-shaft-700 p-2 rounded-full hover:text-bright-sun-400 w-10 m-1  place-self-end">
                  <IconBookmark />
                </div>
                <Link to="/about-company">
                  <Button variant="outline" color="brightSun.4">
                    Visit
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque,
              suscipit esse! Voluptatum, unde dolorem. Nesciunt fuga totam culpa
              vel voluptate, maxime magnam, minima suscipit eos veniam rem,
              obcaecati alias assumenda!
            </div>
          </div>
        </div>
      </div>
      {props.edit != "edit" && (
        <div className="w-1/3 ">
          <RecomandedJobs />
        </div>
      )}
    </div>
  );
};
export default JobDesc;

// <Divider my="md" color="mineShaft.7"/>
//             <div>
//                 <div className="text-2xl font-bold mb-6">About</div>
//                 <div className="mb-4">{companyData.Overview}</div>
//             </div>
//             <div>
//                 <div className="text-xl  mb-4">Specialties :</div>
//                 <div className="flex flex-wrap text-mine-shaft-200">
//                     {companyData.Specialties.map((skill:any, index:any)=><div className=" m-2 " key={index}>{skill}</div>)}
//                 </div>
//             </div>

// <div><span className="font-bold">For More :</span> <a  className="text-bright-sun-400" href='https://www.google.com/about/careers/applications/jobs/results'>{companyData.Website}</a> </div>
// <div><span className="font-bold">HeadQuaters :</span>  {companyData.Headquarters} </div>
// <div> <span className="font-bold">Comapny Size :</span> {companyData.Size} </div>
