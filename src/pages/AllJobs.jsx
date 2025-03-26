import { Flex } from "antd";
import React, { useContext, useEffect } from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import AllJobsListComponent from "../components/AllJobsListComponent";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const AllJobs = () => {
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
        <Flex style={{ width: "100%", margin: 20 }}>
          <AllJobsListComponent></AllJobsListComponent>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default AllJobs;
