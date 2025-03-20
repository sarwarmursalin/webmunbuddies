import { ArrowLeftOutlined } from "@ant-design/icons";
import { Avatar, Button, Flex, Progress, Timeline, Typography } from "antd";
import React from "react";

const { Text } = Typography;

const items = [
  {
    dot: (
      <Avatar
        style={{ backgroundColor: "#1890FF", verticalAlign: "middle" }}
        size="large"
      >
        1
      </Avatar>
    ),
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>New</Text>
        <Text>You have got a new task</Text>
      </Flex>
    ),
  },
  {
    dot: (
      <Flex>
        <Progress
          type="circle"
          percent={30}
          size={50}
          style={{ background: "#1890FF", borderRadius: 35, color: "white" }}
        />
      </Flex>
    ),
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>
          Arriving at Location. Left 00:00:08
        </Text>
        <Text>You have to arrive at task location</Text>
      </Flex>
    ),
  },
  {
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>Task started</Text>
        <Text>You have started working</Text>
      </Flex>
    ),
  },
  {
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>Task submitted</Text>
        <Text>You have finished the task</Text>
      </Flex>
    ),
  },
  {
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>Payment on hold</Text>
        <Text>Payment pending</Text>
      </Flex>
    ),
  },
  {
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>Task complete</Text>
        <Text>Task successfully completed</Text>
      </Flex>
    ),
  },
];

const ProgressComponent = () => {
  return (
    <Flex vertical={true}>
      <Flex
        vertical={false}
        align="center"
        justify="space-between"
        style={{
          width: 1200,
          background: "white",
          padding: 10,
        }}
      >
        <Flex vertical={false} justify="center" align="center">
          <ArrowLeftOutlined />
          <Text style={{ fontWeight: "bold", fontSize: 20, marginLeft: 10 }}>
            Looking for a Welder
          </Text>
          <Text style={{ marginLeft: 10 }}>Fixed Term</Text>
        </Flex>
        <Button type="primary">Submit Proposal</Button>
      </Flex>
      <Flex vertical={false} style={{ margin: 20, padding: 20 }}>
        <Flex
          vertical={true}
          style={{
            background: "white",
            paddingLeft: 50,
            paddingRight: 50,
            paddingTop: 20,
            paddingBottom: 20,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>
            Task progress
          </Text>
          <Timeline items={items} style={{ marginTop: 20 }} />
        </Flex>
        <Flex
          vertical={true}
          style={{
            width: 800,
            background: "white",
            paddingLeft: 50,
            paddingRight: 50,
            paddingTop: 20,
            paddingBottom: 20,
            marginLeft: 20,
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>
            Update task status
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default ProgressComponent;
