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
  Segmented,
  Switch,
  Tag,
  Typography,
  Upload,
} from "antd";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const { Text } = Typography;

// const data = [
//   { title: "Raxor_Den", description: "Thank you! Great Service." },
//   { title: "John_wells007", description: "When should i get update?" },
//   { title: "Dusty_098", description: "Hi, Are you there?" },
// ];

const ProfileComponent = () => {
  const { loggedInUser } = useContext(AppContext);
  const [editProfile, setEditProfile] = useState(false);

  function onEditProfileClicked(e) {
    setEditProfile(!editProfile);
  }

  const onFinish = (values) => {
    console.log("Success:", values);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  console.log("loggedInUser = ", loggedInUser.current);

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
        <Text style={{ fontWeight: "bold" }}>Profile</Text>
        <a
          href="#"
          onClick={onEditProfileClicked}
          style={{ color: !editProfile ? "blue" : "red" }}
        >
          {!editProfile ? "Edit profile" : "Cancel edit profile"}
        </a>
      </Flex>
      <div style={{ height: 2, background: "#f8f8f8" }}></div>
      <Flex vertical={true} style={{ background: "white", padding: 20 }}>
        <Flex vertical={false} align="center" gap="small">
          <Avatar
            src={loggedInUser.current?.userDetails?.userProfile?.avatar}
          ></Avatar>
          <Text style={{ marginTop: 2 }}>
            {loggedInUser.current?.userDetails?.fullName}
          </Text>
          <Button
            style={{
              background:
                loggedInUser.current?.userType === "Tasker"
                  ? "#FF7A45"
                  : "green",
              color: "white",
            }}
          >
            Tasker
          </Button>
        </Flex>
        {/* <Upload>
          <Button icon={<UploadOutlined />} style={{ marginTop: 20 }}>
            Click to Upload
          </Button>
        </Upload> */}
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
          <Flex vertical={false} style={{ marginTop: 50 }}>
            <Flex vertical={true} style={{ width: "100%" }}>
              <Form.Item
                name="fullname"
                rules={[
                  {
                    required: true,
                    message: "Please input first name",
                  },
                ]}
              >
                <Text disabled={!editProfile}>Full Name</Text>
                <Input
                  value={loggedInUser.current?.userDetails?.fullName}
                  disabled={!editProfile}
                ></Input>
              </Form.Item>
              <Form.Item
                name="phonenumber"
                rules={[
                  {
                    required: true,
                    message: "Please input phone number",
                  },
                ]}
              >
                <Text disabled={!editProfile}>Phone number</Text>
                <Input
                  disabled={!editProfile}
                  value={loggedInUser.current?.user?.cellphoneNumber}
                />
              </Form.Item>
              <Form.Item
                name="ratetype"
                rules={[
                  {
                    required: true,
                    message: "Please input rate type",
                  },
                ]}
              >
                <Flex vertical={true}>
                  <Text disabled={!editProfile}>Rate Type</Text>
                  <Segmented
                    disabled={!editProfile}
                    style={{ width: 200 }}
                    options={["Fixed Rate", "Hourly Rate"]}
                    defaultValue={
                      loggedInUser.current?.userDetails?.userProfile?.budgetType
                        ?.budgetType
                    }
                  />
                </Flex>
              </Form.Item>
              <Form.Item
                name="addservice"
                rules={[
                  {
                    required: true,
                    message: "Please input service to add",
                  },
                ]}
              >
                <Flex vertical={true}>
                  <Text style={{ fontWeight: "bold" }}>Expert for service</Text>
                  <Flex gap="4px 0" wrap style={{ marginTop: 10 }}>
                    {loggedInUser.current?.userDetails?.userProfile?.providedServiceCategory
                      ?.split("|")
                      .map((item, index) => (
                        <Tag key={item + "" + index} bordered={false}>
                          {item}
                        </Tag>
                      ))}
                  </Flex>
                  <Input style={{ marginTop: 10 }} hidden={true} />
                  <Button
                    type="primary"
                    style={{ marginTop: 20 }}
                    hidden={true}
                  >
                    Add
                  </Button>
                </Flex>
              </Form.Item>
              {/* <Form.Item
                name="myavailability"
                rules={[
                  {
                    required: true,
                    message: "Please input phone number",
                  },
                ]}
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
              </Form.Item> */}
            </Flex>
            <Flex vertical={true} style={{ width: "100%", marginLeft: 80 }}>
              {/* <Form.Item
                name="lastname"
                rules={[
                  {
                    required: true,
                    message: "Please input last name",
                  },
                ]}
              >
                <Text>Last Name</Text>
                <Input />
              </Form.Item> */}
              <Form.Item
                name="email"
                rules={[
                  {
                    required: true,
                    message: "Please input email",
                  },
                ]}
              >
                <Text disabled={!editProfile}>Email</Text>
                <Input
                  disabled={!editProfile}
                  value={loggedInUser.current?.user?.email}
                />
              </Form.Item>
              <Form.Item
                name="address"
                rules={[
                  {
                    required: true,
                    message: "Please input address",
                  },
                ]}
              >
                <Text disabled={!editProfile}>Address</Text>
                <Input
                  value={
                    loggedInUser.current?.userDetails?.taskerProfile?.address
                  }
                  disabled={!editProfile}
                />
              </Form.Item>
              <Form.Item
                name="rate"
                rules={[
                  {
                    required: true,
                    message: "Please input hourly rate",
                  },
                ]}
              >
                <Text disabled={!editProfile}>Rate</Text>
                <Input
                  value={
                    loggedInUser.current?.userDetails?.taskerProfile?.payRate
                  }
                  disabled={!editProfile}
                />
              </Form.Item>
            </Flex>
          </Flex>
          <Button
            type="primary"
            style={{ marginTop: 20, width: "100%" }}
            hidden={true}
          >
            Save profile
          </Button>
        </Form>
      </Flex>
    </Flex>
  );
};
export default ProfileComponent;
