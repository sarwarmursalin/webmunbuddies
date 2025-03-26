import { Flex } from "antd";
import React, { useContext, useEffect } from "react";
import LeftMenuComponent from "../components/LeftMenuComponent";
import LogoBrandComponent from "../components/LogoBrandComponent";
import ProgressComponent from "../components/ProgressComponent";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const ProgressPage = ({ task }) => {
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
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <ProgressComponent></ProgressComponent>
      </Flex>
    </Flex>
  );
};

export default ProgressPage;
