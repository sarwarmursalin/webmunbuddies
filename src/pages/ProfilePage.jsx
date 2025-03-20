import { Flex } from "antd";
import React from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import ProfileComponent from "../components/ProfileComponent";

const ProfilePage = () => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <ProfileComponent></ProfileComponent>
      </Flex>
    </Flex>
  );
};

export default ProfilePage;
