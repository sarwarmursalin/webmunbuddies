import { Flex } from "antd";
import React from "react";
import LeftMenuComponent from "../components/LeftMenuComponent";
import LogoBrandComponent from "../components/LogoBrandComponent";
import ProgressComponent from "../components/ProgressComponent";
import MessageComponent from "../components/MessageComponent";

const ProgressPage = ({ task }) => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <ProgressComponent></ProgressComponent>
      </Flex>
    </Flex>
  );
};

export default ProgressPage;
