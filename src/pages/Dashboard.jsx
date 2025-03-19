import { Flex } from "antd";
import React from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import TaskStatisticComponent from "../components/TaskStatisticComponent";
import AllJobsListComponent from "../components/AllJobsListComponent";
import TaskListComponent from "../components/TaskListComponent";
import MilestoneComponent from "../components/MilestoneComponent";
import InboxListComponent from "../components/InboxListComponent";

const Dashboard = () => {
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

export default Dashboard;
