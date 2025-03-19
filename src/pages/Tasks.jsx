import { Flex } from "antd";
import React from "react";
import LeftMenuComponent from "../components/LeftMenuComponent";
import LogoBrandComponent from "../components/LogoBrandComponent";
import TaskListComponent from "../components/TaskListComponent";

const Tasks = () => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex
        vertical={false}
        style={{ width: "100%", height: "100%", background: "#f8f8f8" }}
      >
        <LeftMenuComponent />
        <Flex vertical={true} style={{ width: "100%" }}>
          <Flex vertical={false}>
            <Flex vertical={true}>
              <TaskListComponent></TaskListComponent>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Tasks;
