import { Button, Flex, Form, Input, Typography } from "antd";
import React, { useContext } from "react";
import divider from "../assets/divider.svg";
import login_bg from "../assets/login_bg.png";
import { auth_url, service_base_url } from "../data/ServerConstant";
import { getAPI, postAPI } from "../data/DataProvider";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const { Title, Text } = Typography;

const login_bg_style = {
  width: "100%",
  height: "930px",
  backgroundImage: `url(${login_bg})`,
  backgroundSize: "cover",
};

const Login = () => {
  const abortController = new AbortController();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { token, setToken, loggedInUser } = useContext(AppContext);

  const onSubmitSend = (values) => {
    console.log("send login = " + JSON.stringify(values));

    var replacedUrl = auth_url + "login";

    const requestBody = {
      userName: values.email,
      password: values.password,
    };

    postAPI(replacedUrl, requestBody, undefined, abortController)
      .then((data) => {
        console.log("Response received login = " + JSON.stringify(data.data));
        form.resetFields();
        setToken(data.data.token);
        navigate("/");
        replacedUrl = service_base_url + "getUserDetails?email=" + values.email;
        getAPI(replacedUrl, data.data.token, abortController)
          .then((data) => {
            console.log(
              "Response received getUserDetails = " + JSON.stringify(data.data)
            );

            const lu = data.data.userDetails;
            loggedInUser.current = {
              userType: data.data.userType,
              userDetails: lu,
              user: data.data.user,
            };

            navigate("/");
          })
          .catch((error) => {
            console.log("Error received = " + error);
          });
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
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
        <Form onFinish={onSubmitSend} form={form}>
          <Flex vertical={false} align="center" style={{ marginBottom: 5 }}>
            <Text style={{ color: "red" }}>*&nbsp;</Text>
            <Text>Email Address/ Username</Text>
          </Flex>
          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                message: "Please input your email address",
              },
            ]}
          >
            <Input style={{ width: 400 }} autoComplete="off"></Input>
          </Form.Item>
          <Flex vertical={false} align="center" style={{ marginBottom: 5 }}>
            <Text style={{ color: "red" }}>*&nbsp;</Text>
            <Text>Password</Text>
          </Flex>
          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "Please input your email address",
              },
            ]}
          >
            <Input.Password
              style={{ width: 400 }}
              autoComplete="off"
            ></Input.Password>
          </Form.Item>
          <Form.Item label={null}>
            <Button type="primary" style={{ width: "100%" }} htmlType="submit">
              Login
            </Button>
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
