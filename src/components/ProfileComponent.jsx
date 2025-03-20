import { UploadOutlined } from "@ant-design/icons";
import { Avatar, Button, Flex, Typography, Upload } from "antd";

const { Text } = Typography;

// const data = [
//   { title: "Raxor_Den", description: "Thank you! Great Service." },
//   { title: "John_wells007", description: "When should i get update?" },
//   { title: "Dusty_098", description: "Hi, Are you there?" },
// ];

const data = [
  {
    title: "Looking for welder",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "500$",
    paymentType: "Fixed Term",
  },
  {
    title: "Looking for technician",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "1500$",
    paymentType: "Fixed Term",
  },
  {
    title: "Looking for plumber",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "25$/hr",
    paymentType: "Hourly",
  },
];

const ProfileComponent = () => {
  function onEditProfileClicked(e) {}

  return (
    <Flex vertical={true} style={{ width: "100%", margin: 20 }}>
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
        <div style={{ fontWeight: "bold" }}>Profile</div>
        <a href="#" onClick={onEditProfileClicked}>
          Edit profile
        </a>
      </Flex>
      <div style={{ height: 2, background: "#f8f8f8" }}></div>
      <Flex vertical={true} style={{ background: "white", padding: 20 }}>
        <Flex vertical={false} align="center" gap="small">
          <Avatar></Avatar>
          <Text>Will Doe</Text>
          <Button style={{ background: "#FF7A45" }}>Tasker</Button>
        </Flex>
        <Upload>
          <Button icon={<UploadOutlined />} style={{ marginTop: 20 }}>
            Click to Upload
          </Button>
        </Upload>
      </Flex>
    </Flex>
  );
};
export default ProfileComponent;
