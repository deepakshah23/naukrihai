import { Tabs } from "@mantine/core";
import JobHistoryCard from "./JobHistoryCard";

const JobHistory=()=>{
    return(
        <div className="p-4">
          <Tabs variant="outline" radius="lg" defaultValue="Applied">
      <Tabs.List>
        <Tabs.Tab value="Applied" >
          Applied
        </Tabs.Tab>
        <Tabs.Tab value="Saved">
          Saved
        </Tabs.Tab>
        <Tabs.Tab value="Offered" >
          Offered
        </Tabs.Tab>
        <Tabs.Tab value="Interviewing" >
          Interviewing
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="Applied">
       <JobHistoryCard applied/>
      </Tabs.Panel>

      <Tabs.Panel value="Saved">
      <JobHistoryCard saved/>
      </Tabs.Panel>

      <Tabs.Panel value="Offered">
      <JobHistoryCard offered/>
      </Tabs.Panel>
      <Tabs.Panel value="Interviewing">
        
      <JobHistoryCard Interviewing/>
      </Tabs.Panel>
    </Tabs>
        </div>
    )
}
export default JobHistory;