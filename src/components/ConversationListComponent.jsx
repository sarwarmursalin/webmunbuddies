import { Avatar, Flex, List, Typography } from "antd";
import React, { useState } from "react";
import { dateFormats, formatDate } from "../utils/dateFormatHandler";
const { Text } = Typography;

const data = [
  {
    senderName: "Raxor_Den",
    message: "Thank you! Great Service.",
    my_message: false,
  },
  {
    senderName: "John_wells007",
    message: "When should i get update?",
    my_message: true,
  },
  {
    senderName: "John_wells007",
    message: "Hi, Are you there?",
    my_message: true,
  },
];

const ConversationListComponent = ({ conversationData, myUserId, loading }) => {
  function getConversation(item, index) {
    if (item.my_message === undefined) {
      item.my_message = item.senderId === myUserId;
    }
    if (item.my_message) {
      return (
        <Flex vertical={false} justify="flex-end">
          <Flex vertical={true} style={{ textAlign: "end", marginRight: 10 }}>
            <Text style={{ fontWeight: "bold", fontSize: 14 }}>Me</Text>
            <Text style={{ fontSize: 13 }}>{item.message}</Text>
            <Text style={{ fontSize: 11 }}>
              {formatDate(item.messageTime, dateFormats.ddMMMyyyy_mon_HHmmss)}
            </Text>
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
              {item.senderName}
            </Text>
            <Text style={{ fontSize: 13 }}>{item.message}</Text>
            <Text style={{ fontSize: 11 }}>
              {formatDate(item.messageTime, dateFormats.ddMMMyyyy_mon_HHmmss)}
            </Text>
          </Flex>
        </Flex>
      );
    }
  }

  return (
    <List
      loading={loading}
      itemLayout="horizontal"
      dataSource={conversationData}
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
