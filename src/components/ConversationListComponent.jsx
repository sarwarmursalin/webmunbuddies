import { Avatar, Flex, List, Typography } from "antd";
import React from "react";
const { Text } = Typography;

const data = [
  {
    title: "Raxor_Den",
    description: "Thank you! Great Service.",
    my_message: false,
  },
  {
    title: "John_wells007",
    description: "When should i get update?",
    my_message: true,
  },
  {
    title: "John_wells007",
    description: "Hi, Are you there?",
    my_message: true,
  },
];

const ConversationListComponent = () => {
  function getConversation(item, index) {
    if (item.my_message) {
      return (
        <Flex vertical={false} justify="flex-end">
          <Flex vertical={true} style={{ textAlign: "end", marginRight: 10 }}>
            <Text style={{ fontWeight: "bold", fontSize: 14 }}>Me</Text>
            <Text style={{ fontSize: 13 }}>{item.description}</Text>
          </Flex>
          <Avatar
            src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
          />
        </Flex>
      );
    } else {
      return (
        <Flex vertical={false}>
          <Avatar
            src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
          />
          <Flex vertical={true} style={{ marginLeft: 10 }}>
            <Text style={{ fontWeight: "bold", fontSize: 14 }}>
              {item.title}
            </Text>
            <Text style={{ fontSize: 13 }}>{item.description}</Text>
          </Flex>
        </Flex>
      );
    }
  }

  return (
    <List
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item, index) => (
        <List.Item style={{ background: "white" }}>
          <List.Item.Meta
            style={{
              paddingLeft: 10,
              paddingRight: 10,
            }}
            description={getConversation(item, index)}
          />
        </List.Item>
      )}
    />
  );
};

export default ConversationListComponent;
