import { Flex } from "antd";
import React from "react";
import LogoBrandComponent from "../components/LogoBrandComponent";
import LeftMenuComponent from "../components/LeftMenuComponent";
import MessageComponent from "../components/MessageComponent";

const MessagePage = () => {
  return (
    <Flex vertical={true}>
      <LogoBrandComponent />
      <Flex vertical={false} style={{ background: "#f8f8f8" }}>
        <LeftMenuComponent />
        <MessageComponent></MessageComponent>
      </Flex>
    </Flex>
  );
};

export default MessagePage;
