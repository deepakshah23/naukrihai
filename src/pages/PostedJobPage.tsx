import { Badge, Tabs } from "@mantine/core";
import PostedJobCard from "../PostedJobs/postedJobCard";
import { jobList } from "../Data/JobsData";
import JobDesc from "../JobDesc/JobDesc";
import TalentCard from "../FindTalent/TalentCard";
import { talents } from "../Data/TalentData";
const PostedJobPage = () => {
  return (
    <div className="bg-mine-shaft-950 flex">
      <div className="w-1/6">
        <div className="text-xl font-semibold p-4 ">Jobs</div>

        <Tabs
          variant="pills"
          defaultValue="Active[4]"
          className="ml-4 mt-4 pb-4"
        >
          <Tabs.List className="[&_button[aria-selected='false']]:bg-mine-shaft-700 mb-4">
            <Tabs.Tab value="Active[4]">Active[4]</Tabs.Tab>
            <Tabs.Tab value="Drafts[1]">Drafts[4]</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="Active[4]">
            {jobList.map((job) => (
              <PostedJobCard {...job} />
            ))}
          </Tabs.Panel>

          <Tabs.Panel value="Drafts[1]">Drafts[4] tab content</Tabs.Panel>
        </Tabs>
      </div>

      <div className="w-2/3  ml-14">
        <div className="mt-6 mb-6">
          <div className="flex gap-3 ">
            <div className="text-xl">Software Engineer</div>{" "}
            <Badge color="brightSun.5" size="sm">
              New
            </Badge>{" "}
          </div>
          <div>New York, United State</div>
        </div>
        <Tabs variant="outline" defaultValue="Overview" radius="md">
          <Tabs.List>
            <Tabs.Tab value="Overview">Overview</Tabs.Tab>
            <Tabs.Tab value="Applications">Applications</Tabs.Tab>
            <Tabs.Tab value="Invited">Invited</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="Overview">
            <JobDesc edit="edit" />
          </Tabs.Panel>

          <Tabs.Panel
            value="Applications"
            className="flex flex-wrap mt-6 justify-evenly"
          >
            <TalentCard talent={talents} width="40%" posted />
          </Tabs.Panel>

          <Tabs.Panel
            value="Invited"
            className="flex flex-wrap mt-6 justify-evenly"
          >
            <TalentCard talent={talents} width="40%" invited />
          </Tabs.Panel>
        </Tabs>
      </div>
    </div>
  );
};
export default PostedJobPage;
