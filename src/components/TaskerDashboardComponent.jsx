import { Flex } from "antd";
import LogoBrandComponent from "./LogoBrandComponent";
import LeftMenuComponent from "./LeftMenuComponent";
import TaskStatisticComponent from "./TaskStatisticComponent";
import MilestoneComponent from "./MilestoneComponent";
import InboxListComponent from "./InboxListComponent";
import AllJobsListComponent from "./AllJobsListComponent";
import TaskListComponent from "./TaskListComponent";

const TaskerDashboardComponent = () => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex
        vertical={false}
        style={{ width: "100%", height: "100%", background: "#f8f8f8" }}
      >
        <LeftMenuComponent />
        <Flex vertical={true} style={{ width: "100%" }}>
          <TaskStatisticComponent />
          <Flex vertical={false}>
            <Flex vertical={true}>
              <AllJobsListComponent></AllJobsListComponent>
              <TaskListComponent></TaskListComponent>
            </Flex>
            <Flex vertical={true}>
              <MilestoneComponent></MilestoneComponent>
              <InboxListComponent></InboxListComponent>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};
export default TaskerDashboardComponent;
