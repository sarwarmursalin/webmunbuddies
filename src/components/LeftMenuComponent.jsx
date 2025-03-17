import React from "react";
import dashboard from "../assets/dashboard.svg";
import alljobs from "../assets/alljobs.svg";
import tasks from "../assets/tasks.svg";
import account from "../assets/account.svg";
import messages from "../assets/messages.svg";
import { Flex, Menu } from "antd";

const items = [
  {
    key: "1",
    icon: dashboard,
    label: "Dashboard",
  },
  {
    key: "2",
    icon: alljobs,
    label: "All Jobs",
  },
  {
    key: "3",
    icon: tasks,
    label: "Tasks",
  },
  {
    key: "4",
    icon: account,
    label: "Account",
  },
  {
    key: "5",
    icon: messages,
    label: "Messages",
  },
];

const LeftMenuComponent = () => {
  return (
    <Menu
      mode="inline"
      style={{
        width: 208,
        color: "#FFFFFF",
      }}
    >
      {items.map((item) => (
        <Menu.Item key={item.key} className="h-40">
          <Flex vertical={false} align="center">
            <img src={item.icon} style={{ width: 14, height: 14 }}></img>
            <div style={{ width: 185, marginLeft: 9 }}>{item.label}</div>
          </Flex>
        </Menu.Item>
      ))}
    </Menu>
  );
};
export default LeftMenuComponent;
