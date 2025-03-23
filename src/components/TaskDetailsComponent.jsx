import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Flex, Image, Typography } from "antd";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";
import React, { useEffect } from "react";
import { service_base_url } from "../data/ServerConstant";
import { getAPI } from "../data/DataProvider";

const { Title, Text } = Typography;

const TaskDetailsComponent = () => {
  const token = ""; //useSelector((state) => state.auth.token);
  const abortController = new AbortController();

  useEffect(() => {
    const replacedUrl = service_base_url + "getServiceRequestDetails?id=" + 1;

    getAPI(replacedUrl, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        setData(data.data.matches);
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
  }, []);


  return (
    <Flex vertical={true}>
      <Flex
        vertical={false}
        align="center"
        justify="space-between"
        style={{
          width: 1200,
          background: "white",
          padding: 10,
        }}
      >
        <Flex vertical={false} justify="center" align="center">
          <ArrowLeftOutlined />
          <Text style={{ fontWeight: "bold", fontSize: 20, marginLeft: 10 }}>
            Looking for a Welder
          </Text>
          <Text style={{ marginLeft: 10 }}>Fixed Term</Text>
        </Flex>
        <Button type="primary">Submit Proposal</Button>
      </Flex>
      <Flex
        vertical={true}
        style={{ background: "white", margin: 20, padding: 20 }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 20 }}>
          Job Description
        </Text>
        <Text style={{ marginTop: 20 }}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset sheets containing Lorem Ipsum passages, and
          more recently with desktop publishing software like Aldus PageMaker
          including versions of Lorem Ipsum.
        </Text>
        <Flex
          vertical={false}
          justify="space-between"
          style={{ marginTop: 50 }}
        >
          <Flex vertical={true} style={{ padding: 20, background: "#f8f8f8" }}>
            <Text>Duration</Text>
            <Text>Less than 1 month</Text>
          </Flex>
          <Flex vertical={true} style={{ padding: 20, background: "#f8f8f8" }}>
            <Text>Location</Text>
            <Text>135 Ennis Avenue</Text>
          </Flex>
          <Flex vertical={true} style={{ padding: 20, background: "#f8f8f8" }}>
            <Text>Budget</Text>
            <Text>$500</Text>
          </Flex>
          <Flex vertical={true} style={{ padding: 20, background: "#f8f8f8" }}>
            <Text>Skills Required</Text>
            <Text>Welding, Time management, Heavy Duty</Text>
          </Flex>
        </Flex>
        <Flex vertical={true} style={{ marginTop: 50 }}>
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>Gallery</Text>
          <Flex vertical={false} gap="middle">
            <Image width={250} height={150} src={one} />
            <Image width={250} height={150} src={two} />
            <Image width={250} height={150} src={three} />
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default TaskDetailsComponent;