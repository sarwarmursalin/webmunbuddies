import { UploadOutlined } from "@ant-design/icons";
import {
  Avatar,
  Button,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Row,
  Tag,
  Typography,
  Upload,
} from "antd";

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

  const onFinish = (values) => {
    console.log("Success:", values);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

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
        <Form
          name="basic"
          wrapperCol={{
            span: 24,
          }}
          initialValues={{
            remember: true,
          }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          colon={false}
        >
          <Flex vertical={false} style={{ marginTop: 50 }} gap="large">
            <Flex vertical={true}>
              <Form.Item
                name="firstname"
                rules={[
                  {
                    required: true,
                    message: "Please input first name",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>First Name</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="phonenumber"
                rules={[
                  {
                    required: true,
                    message: "Please input phone number",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>Phone number</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="address"
                rules={[
                  {
                    required: true,
                    message: "Please input address",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>Address</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="myavailability"
                rules={[
                  {
                    required: true,
                    message: "Please input phone number",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Flex vertical={true}>
                  <Text style={{ fontWeight: "bold" }}>My availability</Text>
                  <Text style={{ marginTop: 10 }}>
                    List your availability based on the days you are available
                    to work
                  </Text>
                  <Checkbox.Group
                    style={{
                      width: "100%",
                      marginTop: 10,
                    }}
                  >
                    <Row>
                      <Col span={8}>
                        <Checkbox value="sat">Saturday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="sun">Sunday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="mon">Monday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="tue">Tuesday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="wed">Wednesday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="thu">Thursday</Checkbox>
                      </Col>
                      <Col span={8}>
                        <Checkbox value="fri">Friday</Checkbox>
                      </Col>
                    </Row>
                  </Checkbox.Group>
                </Flex>
              </Form.Item>
            </Flex>
            <Flex vertical={true}>
              <Form.Item
                name="lastname"
                rules={[
                  {
                    required: true,
                    message: "Please input last name",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>Last Name</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Please input email",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>Email</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="hourlyrate"
                rules={[
                  {
                    required: true,
                    message: "Please input hourly rate",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Text>Hourly rate</Text>
                <Input />
              </Form.Item>
              <Form.Item
                name="addservice"
                rules={[
                  {
                    required: true,
                    message: "Please input service to add",
                  },
                ]}
                style={{ width: 500 }}
              >
                <Flex vertical={true}>
                  <Text style={{ fontWeight: "bold" }}>Add your service</Text>
                  <Input style={{ marginTop: 10 }} />
                  <Button type="primary" style={{ marginTop: 20 }}>
                    Add
                  </Button>
                  <Flex gap="4px 0" wrap style={{ marginTop: 10 }}>
                    <Tag bordered={false} closable>
                      Welding
                    </Tag>
                    <Tag bordered={false} closable>
                      Plumbing
                    </Tag>
                    <Tag bordered={false} closable>
                      Repairing
                    </Tag>
                  </Flex>
                </Flex>
              </Form.Item>
            </Flex>
          </Flex>
          <Button type="primary" style={{ marginTop: 20, width: "100%" }}>
            Save profile
          </Button>
        </Form>
      </Flex>
    </Flex>
  );
};
export default ProfileComponent;
