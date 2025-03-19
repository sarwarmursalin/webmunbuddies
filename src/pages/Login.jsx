import { Button, Flex, Form, Input, Typography } from "antd";
import React from "react";
import divider from "../assets/divider.svg";
import login_bg from "../assets/login_bg.png";

const { Title, Text } = Typography;

const login_bg_style = {
  width: "100%",
  height: "930px",
  backgroundImage: `url(${login_bg})`,
  backgroundSize: "cover",
};

const Login = () => {
  const onFinish = (values) => {
    console.log("Success:", values);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Flex
      vertical={false}
      style={login_bg_style}
      justify="center"
      align="center"
    >
      <Flex
        vertical={true}
        style={{
          width: 600,
          background: "linear-gradient(#DBF9FF, #FFFFFF)",
          padding: 50,
        }}
        align="center"
      >
        <Title level={2} style={{ marginBottom: 40 }}>
          Log In to MUN Buddies
        </Title>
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
          <Form.Item
            name="username"
            rules={[
              {
                required: true,
                message: "Please input your Email Address/ Username!",
              },
            ]}
            style={{ width: 400 }}
          >
            <Flex vertical={false}>
              <Text style={{ color: "red", marginBottom: 5 }}>*&nbsp;</Text>
              <Text>Email Address/ Username</Text>
            </Flex>
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "Please input your password!",
              },
            ]}
            style={{ width: 400 }}
          >
            <Flex vertical={false}>
              <Text style={{ color: "red", marginBottom: 5 }}>*&nbsp;</Text>
              <Text>Password</Text>
            </Flex>
            <Input.Password />
          </Form.Item>

          <Form.Item label={null} style={{ width: 400 }}>
            <Flex justify="center">
              <Button type="primary" htmlType="submit">
                Log in
              </Button>
            </Flex>
          </Form.Item>
        </Form>
        <Flex vertical={false} align="center" style={{ marginTop: 10 }}>
          <Text>Don’t have an Account?</Text>
          <img src={divider} style={{ marginLeft: 10, marginRight: 10 }}></img>
          <a>Signup</a>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Login;
