import { Avatar, Flex, List } from "antd";
import divider from "../assets/divider.svg";
import dotmore from "../assets/dotmore.svg";
import { useContext, useEffect, useState } from "react";
import { service_base_url } from "../data/ServerConstant";
import { getAPI } from "../data/DataProvider";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { AppContext } from "../context/AppContext";

const initialData = [
  {
    title: "Looking for welder",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "500$",
    budgetType: "Fixed Term",
  },
  {
    title: "Looking for technician",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "1500$",
    budgetType: "Fixed Term",
  },
  {
    title: "Looking for plumber",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "25$/hr",
    budgetType: "Hourly",
  },
];

const AllJobsListComponent = () => {
  const { token } = useContext(AppContext);
  const abortController = new AbortController();
  const [data, setData] = useState(initialData);
  const navigate = useNavigate(); // Get the navigate function

  useEffect(() => {
    const replacedUrl = service_base_url + "getMatchingJobs?taskerId=" + 1;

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
    <Flex vertical={true} style={{ width: "100%", margin: 20 }}>
      <div
        style={{
          paddingTop: 20,
          paddingBottom: 20,
          paddingLeft: 10,
          paddingRight: 10,
          background: "white",
          fontWeight: "bold",
        }}
      >
        All jobs that best matches your skills
      </div>
      <div style={{ height: 2, background: "#f8f8f8" }}></div>
      <List
        itemLayout="horizontal"
        dataSource={data}
        pagination={{
          // onChange: (page) => {
          //   console.log(page);
          // },
          pageSize: 3,
        }}
        renderItem={(item, index) => (
          <List.Item style={{ background: "white" }}>
            <List.Item.Meta
              style={{ paddingLeft: 10, paddingRight: 10 }}
              avatar={
                <Avatar
                  src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
                />
              }
              title={<div style={{ fontSize: 16 }}>{item.title}</div>}
              description={
                <Flex vertical={true}>
                  <div style={{ fontSize: 13 }}>{item.description}</div>
                  <div style={{ fontSize: 13, marginTop: 5 }}>
                    {"Budget: " + item.budget}
                  </div>
                </Flex>
              }
            />
            <Flex style={{ marginRight: 10 }} align="center" vertical={false}>
              <div style={{ marginRight: 10 }}>{item.budgetType}</div>
              <img style={{ marginRight: 10 }} src={divider}></img>
              <a
                style={{ marginRight: 10 }}
                onClick={() => navigate(`/messages`)}
              >
                {" "}
                Message
              </a>
              <img style={{ marginRight: 10 }} src={divider}></img>
              {/* Use navigate to go to the route for details */}
              <a
                style={{ marginRight: 10 }}
                onClick={() => navigate(`/taskdetails/${item.id}`)}
              >
                {" "}
                Details
              </a>
              <a>
                <img style={{ marginRight: 10 }} src={dotmore}></img>
              </a>
            </Flex>
          </List.Item>
        )}
      />
    </Flex>
  );
};
export default AllJobsListComponent;
