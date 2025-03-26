import React from "react";
import dashboard from "../assets/dashboard.svg";
import alljobs from "../assets/alljobs.svg";
import tasks from "../assets/tasks.svg";
import account from "../assets/account.svg";
import messages from "../assets/messages.svg";
import { Flex, Menu } from "antd";
import { useNavigate } from "react-router-dom";

const items = [
  {
    key: "1",
    icon: dashboard,
    label: "Dashboard",
    path: "/",
  },
  {
    key: "2",
    icon: alljobs,
    label: "All Jobs",
    path: "/alljobs",
  },
  {
    key: "3",
    icon: tasks,
    label: "Tasks",
    path: "/tasks",
  },
  {
    key: "4",
    icon: account,
    label: "Account",
    path: "/profile",
  },
  {
    key: "5",
    icon: messages,
    label: "Messages",
    path: "/messages",
  },
  {
    key: "6",
    icon: messages,
    label: "Progress",
    path: "/progress",
  },
];

const LeftMenuComponent = () => {
  const navigate = useNavigate();

  function onClick(e) {
    const key = e.key;
    const clickedItem = items.filter((item) => {
      return item.key === key;
    });
    navigate(clickedItem[0].path);
  }

  return (
    <Menu
      mode="inline"
      style={{
        width: 208,
        color: "#FFFFFF",
      }}
      onClick={onClick}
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
