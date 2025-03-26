import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Flex, Image, Typography } from "antd";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";
import React, { useContext, useEffect, useState } from "react";
import { service_base_url } from "../data/ServerConstant";
import { getAPI } from "../data/DataProvider";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

// Initial placeholder data
const initialData = {
  id: 1,
  title: "Looking for welder",
  details:
    "Ant Design, a design language for background applications, is refined by Ant UED Team.",
  budget: "$500",
  budgetType: "Fixed Term",
  duration: "Less than 1 month",
  location: "135 Ennis Avenue",
  skillsRequired: "Welding, Time management, Heavy Duty",
  images: [one, two, three], // Default images
};

const { Title, Text } = Typography;

const TaskDetailsComponent = () => {
  const navigate = useNavigate(); // Get the navigate function
  const { id } = useParams(); // Extract the `id` from the URL
  const { token } = useContext(AppContext);
  const abortController = new AbortController();
  const [data, setData] = useState(initialData); // State to hold job details

  useEffect(() => {
    const replacedUrl = service_base_url + "getServiceRequest?id=" + id;
    getAPI(replacedUrl, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        // setData(data.data.matches);

        // Transform the API response into the expected structure
        const transformedData = {
          id: data.data.id,
          title: data.data.title || "No Title", // Use "details" as the title
          details: data.data.serviceDetails?.details || "No Description", // Use "details" as the description
          budget: data.data.budget || "$0", // Default budget
          budgetType: data.data.budgetType?.budgetType || "Fixed Term", // Default budget type
          duration: data.data.duration || "N/A", // Default duration
          location: data.data.location || "N/A", // Default location
          skillsRequired: data.data.skillsRequired || "N/A", // Default skills
          images: data.data.imageList || [one, two, three], // Default images
        };

        // Update the state with the transformed data
        setData(transformedData);
      })
      .catch((error) => {
        console.log("Error received = " + error);
      });
  }, [id]);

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
          {/* Add onClick to navigate back or redirect to home */}
          <ArrowLeftOutlined
            style={{ cursor: "pointer" }}
            onClick={() => navigate(-1)} // Call the back navigation handler
          />
          <Text style={{ fontWeight: "bold", fontSize: 20, marginLeft: 10 }}>
            {data.title}
          </Text>
          <Text style={{ marginLeft: 10 }}>{data.budgetType}</Text>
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
        <Text style={{ marginTop: 20 }}>{data.details}</Text>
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
            <Text>${data.budget}</Text>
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