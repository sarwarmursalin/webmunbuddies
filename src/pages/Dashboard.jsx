import { Flex } from "antd";
import React, { useContext } from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import TaskStatisticComponent from "../components/TaskStatisticComponent";
import AllJobsListComponent from "../components/AllJobsListComponent";
import TaskListComponent from "../components/TaskListComponent";
import MilestoneComponent from "../components/MilestoneComponent";
import InboxListComponent from "../components/InboxListComponent";
import { AppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { token, loggedInUser } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("token in dashboard = " + token);
    if (token === undefined) {
      navigate("/login");
    } else {
      console.log("loggedInUser = ", loggedInUser.current);
    }
  }, []);

  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <Flex vertical={true} style={{ margin: 20 }} gap={"large"}>
          <TaskStatisticComponent />
          <Flex vertical={false} gap={"large"}>
            <Flex vertical={true} gap={"large"} style={{ width: "100%" }}>
              <AllJobsListComponent></AllJobsListComponent>
              <TaskListComponent></TaskListComponent>
            </Flex>
            {/* <Flex vertical={true} style={{ width: "20%" }}>
              <MilestoneComponent></MilestoneComponent>
              <InboxListComponent></InboxListComponent>
            </Flex> */}
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Dashboard;
