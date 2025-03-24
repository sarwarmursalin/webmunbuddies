import { UploadOutlined } from "@ant-design/icons";
import {
  Avatar,
  Button,
  Flex,
  Form,
  Input,
  Table,
  Typography,
  Upload,
} from "antd";
import { createStyles } from "antd-style";
import { runes } from "runes2";
import ConversationListComponent from "./ConversationListComponent";
import { communication_url } from "../data/ServerConstant";
import { useContext, useEffect, useRef, useState } from "react";
import { getAPI, postAPI } from "../data/DataProvider";
import { dateFormats, formatDate } from "../utils/dateFormatHandler";
import { AppContext } from "../context/AppContext";

const { Text } = Typography;
const { TextArea } = Input;

const useStyle = createStyles(({ css, token }) => {
  const { antCls } = token;
  return {
    customTable: css`
      ${antCls}-table {
        ${antCls}-table-container {
          ${antCls}-table-body,
          ${antCls}-table-content {
            scrollbar-width: thin;
            scrollbar-color: #eaeaea transparent;
            scrollbar-gutter: stable;
          }
        }
      }
    `,
  };
});

const initialData = [
  {
    senderName: "Raxor_Den",
    message: "Thank you! Great Service.",
  },
  {
    senderName: "John_wells007",
    message: "When should i get update?",
  },
  {
    senderName: "Dusty_098",
    message: "Hi, Are you there?",
  },
];

const MessageComponent = () => {
  const { token, loggedInUser } = useContext(AppContext);
  const abortController = new AbortController();
  const [data, setData] = useState(initialData);
  const [selectedConversation, setSelectedConversation] = useState({});
  const [conversationData, setConversationData] = useState([]);
  const [conversationLoading, setConversationLoading] = useState(false);
  const [form] = Form.useForm();
  const myUserId = loggedInUser.current.id;

  const { styles } = useStyle();

  const columns = [
    {
      title: "Inbox",
      render: (value, item, index) => {
        return (
          <Flex vertical={false}>
            <Avatar
              src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
            />
            <Flex
              vertical={false}
              style={{ width: "100%" }}
              align="center"
              justify="space-between"
            >
              <Flex vertical={true}>
                <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                  {item.senderName}
                </Text>
                <Text style={{ fontSize: 13 }}>{item.message}</Text>
                <Text style={{ fontSize: 11 }}>
                  {formatDate(
                    item.messageTime,
                    dateFormats.ddMMMyyyy_mon_HHmmss
                  )}
                </Text>
              </Flex>
              <a style={{ marginRight: 10, fontSize: 14 }}>Reply</a>
            </Flex>
          </Flex>
        );
      },
    },
  ];

  useEffect(() => {
    const replacedUrl =
      communication_url +
      "getConversation?userId=" +
      myUserId +
      "&offset=" +
      0 +
      "&count=" +
      100;

    getAPI(replacedUrl, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        setData(data.data.conversationList);
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
  }, []);

  function loadConversation(record) {
    setSelectedConversation(record);
    console.log("Clicked on " + JSON.stringify(record));
    const replacedUrl =
      communication_url +
      "getConversationOfServiceRequest?serviceRequestId=" +
      record.serviceRequestId +
      "&offset=" +
      0 +
      "&count=" +
      100;

    setConversationLoading(true);
    getAPI(replacedUrl, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        setConversationLoading(false);
        setConversationData(data.data.conversationList);
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
  }

  function onSubmitSend(values) {
    console.log("send message = " + JSON.stringify(values.sendMessage));

    const replacedUrl = communication_url + "sendTextMessage";

    const requestBody = {
      serviceRequestId: selectedConversation.serviceRequestId,
      serviceRequestTitle: selectedConversation.serviceRequestTitle,
      message: values.sendMessage,
      senderId: selectedConversation.receiverId,
      senderName: selectedConversation.receiverName,
      receiverId: selectedConversation.senderId,
      receiverName: selectedConversation.senderName,
    };

    postAPI(replacedUrl, requestBody, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        form.resetFields();
        loadConversation(selectedConversation);
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
  }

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
        <Table
          bordered={true}
          showHeader={false}
          columns={columns}
          dataSource={data}
          pagination={false}
          rowHoverable={false}
          rowClassName={(record, index) => (record.viewed ? "viewed" : "")}
          onRow={(record, rowIndex) => {
            return {
              onClick: (event) => {
                loadConversation(record);
              },
            };
          }}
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
          <Text style={{ fontWeight: "bold" }}>
            {selectedConversation.serviceRequestTitle}
          </Text>
        </Flex>
        <div style={{ height: 2 }}></div>
        <ConversationListComponent
          conversationData={conversationData}
          myUserId={myUserId}
          loading={conversationLoading}
        ></ConversationListComponent>
        <Form onFinish={onSubmitSend} form={form}>
          <Form.Item
            name="sendMessage"
            rules={[
              {
                required: true,
                message: "Please input message",
              },
            ]}
          >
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
          </Form.Item>
          {/* <Upload>
          <Button icon={<UploadOutlined />} style={{ marginTop: 20 }}>
            Click to Upload
          </Button>
        </Upload> */}
          <Form.Item label={null}>
            <Button
              type="primary"
              style={{ marginTop: 20, width: "100%" }}
              htmlType="submit"
            >
              Send
            </Button>
          </Form.Item>
        </Form>
      </Flex>
    </Flex>
  );
};
export default MessageComponent;
