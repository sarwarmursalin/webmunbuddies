import { InboxOutlined } from "@ant-design/icons";
import {
  Button,
  Flex,
  Image,
  Input,
  Progress,
  Rate,
  Timeline,
  Typography,
} from "antd";
import { runes } from "runes2";
import React from "react";
import tick_notfilled from "../assets/tick_notfilled.svg";
import tick_filled from "../assets/tick_filled.svg";
import rightarrow from "../assets/rightarrow.svg";
import Dragger from "antd/es/upload/Dragger";

const { Text } = Typography;
const { TextArea } = Input;

const data = [
  {
    title: "Raxor_Den",
    description: "Thank you! Great Service.",
  },
  {
    title: "John_wells007",
    description: "When should i get update?",
  },
  {
    title: "Dusty_098",
    description: "Hi, Are you there?",
  },
];

const items = [
  {
    dot: <Image src={tick_filled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>New</Text>
        <Text style={{ fontSize: 14 }}>You have got a new task</Text>
      </Flex>
    ),
  },
  {
    dot: <Image src={tick_filled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>
          Arriving at Location. Left 00:00:08
        </Text>
        <Text style={{ fontSize: 14 }}>
          You have to arrive at task location
        </Text>
      </Flex>
    ),
  },
  {
    dot: <Image src={tick_filled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>Task started</Text>
        <Text style={{ fontSize: 14 }}>You have started working</Text>
      </Flex>
    ),
  },
  {
    dot: <Image src={tick_filled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>Task submitted</Text>
        <Text style={{ fontSize: 14 }}>You have finished the task</Text>
      </Flex>
    ),
  },
  {
    dot: <Image src={tick_filled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>Payment on hold</Text>
        <Text style={{ fontSize: 14 }}>Payment pending</Text>
      </Flex>
    ),
  },
  {
    dot: <Image src={tick_notfilled} size="large" />,
    children: (
      <Flex vertical={true} style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 16 }}>Task complete</Text>
        <Text style={{ fontSize: 14 }}>Task successfully completed</Text>
      </Flex>
    ),
  },
];

const ProgressComponent = () => {
  return (
    <Flex vertical={false} style={{ width: "100%", margin: 20 }}>
      <Flex vertical={true} style={{ width: "100%" }}>
        <Flex
          vertical={false}
          align="center"
          justify="space-between"
          style={{
            paddingTop: 20,
            paddingBottom: 20,
            paddingLeft: 10,
            paddingRight: 10,
            background: "white",
          }}
        >
          <div style={{ fontWeight: "bold" }}>Inbox</div>
        </Flex>
        <div style={{ height: 2, background: "#f8f8f8" }}></div>
        <Flex
          vertical={false}
          align="center"
          justify="space-between"
          style={{
            paddingTop: 20,
            paddingBottom: 20,
            paddingLeft: 10,
            paddingRight: 10,
            background: "white",
          }}
        >
          <Timeline
            items={items}
            style={{
              marginTop: 10,
              marginBottom: 10,
              marginLeft: 20,
              marginRight: 20,
              background: "white",
            }}
          />
        </Flex>
      </Flex>
      <Flex
        vertical={true}
        style={{
          width: "250%",
          marginLeft: 20,
          background: "white",
          paddingTop: 20,
          paddingBottom: 20,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <Flex vertical={true}>
          <Text style={{ fontWeight: "bold" }}>Update task status</Text>
          <Flex vertical={false} style={{ width: "100%", marginTop: 20 }}>
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              justify="center"
              align="center"
            >
              <img src={tick_filled} style={{ marginRight: 5 }} />
              Task started
            </Flex>
            <img src={rightarrow} />
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              justify="center"
              align="center"
            >
              <img src={tick_filled} style={{ marginRight: 5 }} />
              Task submitted
            </Flex>
            <img src={rightarrow} />
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              justify="center"
              align="center"
            >
              <img src={tick_filled} style={{ marginRight: 5 }} />
              Finish approved
            </Flex>
            <img src={rightarrow} />
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              justify="center"
              align="center"
            >
              <img src={tick_filled} style={{ marginRight: 5 }} />
              Payment on hold
            </Flex>
            <img src={rightarrow} />
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              justify="center"
              align="center"
            >
              <img src={tick_filled} style={{ marginRight: 5 }} />
              Task completed
            </Flex>
          </Flex>
          <Progress
            strokeLinecap="butt"
            type="line"
            percent={20}
            size={{ height: 2 }}
            style={{ marginTop: 10 }}
          />
          <Button style={{ width: 200, marginTop: 10 }} type="primary">
            Mark Task as complete
          </Button>
          <Flex vertical={false} style={{ marginTop: 10 }}>
            <Text>Give tasker a review: </Text>
            <Rate style={{ marginLeft: 5 }} allowHalf defaultValue={2.5} />
          </Flex>
        </Flex>
        <div style={{ height: 2 }}></div>
        <TextArea
          placeholder="Write a message"
          style={{ marginTop: 20 }}
          count={{
            show: true,
            max: 500,
            strategy: (txt) => runes(txt).length,
            exceedFormatter: (txt, { max }) =>
              runes(txt).slice(0, max).join(""),
          }}
          autoSize={{
            minRows: 5,
            maxRows: 10,
          }}
        ></TextArea>
        {/* <Dragger style={{ marginTop: 40 }}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">
            Click or drag file to this area to upload
          </p>
          <p className="ant-upload-hint">
            Support for a single or bulk upload. Strictly prohibited from
            uploading company data or other banned files.
          </p>
        </Dragger> */}
        <Button type="primary" style={{ marginTop: 40, width: "100%" }}>
          Update
        </Button>
      </Flex>
    </Flex>
    // <Flex vertical={true} style={{ width: "100%" }}>
    //   <Flex
    //     vertical={false}
    //     align="center"
    //     justify="space-between"
    //     style={{
    //       background: "white",
    //       padding: 10,
    //     }}
    //   >
    //     <Flex vertical={false} justify="center" align="center">
    //       <ArrowLeftOutlined />
    //       <Text style={{ fontSize: 20, marginLeft: 20 }}>
    //         Looking for a Welder
    //       </Text>
    //       <Text style={{ fontSize: 14, marginLeft: 10, color: "#a9a9a9" }}>
    //         Fixed Term
    //       </Text>
    //     </Flex>
    //     <Button type="primary">Submit Proposal</Button>
    //   </Flex>
    //   <Flex vertical={false} style={{ width: "100%", margin: 20, padding: 20 }}>
    //     <Flex
    //       vertical={true}
    //       style={{
    //         width: "100%",
    //         background: "white",
    //         paddingLeft: 50,
    //         paddingRight: 50,
    //         paddingTop: 20,
    //         paddingBottom: 20,
    //       }}
    //     >
    //       <Text style={{ fontSize: 16 }}>Task progress</Text>
    //       <Timeline items={items} style={{ marginTop: 30 }} />
    //     </Flex>
    //     <Flex
    //       vertical={true}
    //       style={{
    //         width: 800,
    //         background: "white",
    //         paddingLeft: 50,
    //         paddingRight: 50,
    //         paddingTop: 20,
    //         paddingBottom: 20,
    //         marginLeft: 20,
    //       }}
    //     >
    //       <Text style={{ fontWeight: "bold", fontSize: 20 }}>
    //         Update task status
    //       </Text>
    //     </Flex>
    //   </Flex>
    // </Flex>
  );
};

export default ProgressComponent;
