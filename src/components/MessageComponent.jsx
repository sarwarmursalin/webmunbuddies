import { UploadOutlined } from "@ant-design/icons";
import { Avatar, Button, Flex, Input, List, Typography, Upload } from "antd";
import { runes } from "runes2";
import ConversationListComponent from "./ConversationListComponent";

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

const MessageComponent = () => {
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
        <List
          itemLayout="horizontal"
          dataSource={data}
          renderItem={(item, index) => (
            <List.Item style={{ background: "white" }}>
              <List.Item.Meta
                style={{
                  paddingLeft: 24,
                  paddingRight: 24,
                  paddingTop: 16,
                  paddingBottom: 16,
                }}
                avatar={
                  <Avatar
                    src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
                  />
                }
                title={
                  <a
                    style={{ fontWeight: "bold", fontSize: 14 }}
                    href="https://ant.design"
                  >
                    {item.title}
                  </a>
                }
                description={
                  <Flex vertical={true}>
                    <Text style={{ fontSize: 13 }}>{item.description}</Text>
                  </Flex>
                }
              />
              <Flex style={{ marginRight: 10 }} align="center" vertical={false}>
                <a style={{ marginRight: 10, fontSize: 14 }}>Reply</a>
              </Flex>
            </List.Item>
          )}
        />
      </Flex>
      <Flex
        vertical={true}
        style={{
          width: "200%",
          marginLeft: 20,
          background: "white",
          paddingTop: 20,
          paddingBottom: 20,
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <Flex vertical={false} align="center" justify="space-between">
          <Text style={{ fontWeight: "bold" }}>Raxor_Den</Text>
        </Flex>
        <div style={{ height: 2 }}></div>
        <ConversationListComponent></ConversationListComponent>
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
            minRows: 3,
            maxRows: 10,
          }}
        ></TextArea>
        <Upload>
          <Button icon={<UploadOutlined />} style={{ marginTop: 20 }}>
            Click to Upload
          </Button>
        </Upload>
        <Button type="primary" style={{ marginTop: 20, width: "100%" }}>
          Send
        </Button>
      </Flex>
    </Flex>
  );
};
export default MessageComponent;
