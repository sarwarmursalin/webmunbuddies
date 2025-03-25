import { Flex } from "antd";
import React, { useContext, useEffect } from "react";
import LeftMenuComponent from "../components/LeftMenuComponent";
import LogoBrandComponent from "../components/LogoBrandComponent";
import TaskListComponent from "../components/TaskListComponent";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Tasks = () => {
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
        <Flex vertical={true} style={{ width: "100%", margin: 20 }}>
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
