import { Flex } from "antd";
import React from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import AllJobsListComponent from "../components/AllJobsListComponent";

const AllJobs = () => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <AllJobsListComponent></AllJobsListComponent>
      </Flex>
    </Flex>
  );
};

export default AllJobs;
