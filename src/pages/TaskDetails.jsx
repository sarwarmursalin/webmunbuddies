import { Flex } from "antd";
import React, { useContext, useEffect } from "react";
import LeftMenuComponent from "../components/LeftMenuComponent";
import LogoBrandComponent from "../components/LogoBrandComponent";
import TaskDetailsComponent from "../components/TaskDetailsComponent";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const TaskDetails = ({ task }) => {
  const { token } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("token in dashboard = " + token);
    if (token === undefined) {
      navigate("/login");
    }
  }, []);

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
              <TaskDetailsComponent></TaskDetailsComponent>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default TaskDetails;
