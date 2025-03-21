import { Avatar, Flex, List } from "antd";
import divider from "../assets/divider.svg";
import dotmore from "../assets/dotmore.svg";
import { useEffect, useState } from "react";
import { service_base_url } from "../data/ServerConstant";
import { getAPI } from "../data/DataProvider";

const initialData = [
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

const AllJobsListComponent = () => {
  const token = ""; //useSelector((state) => state.auth.token);
  const abortController = new AbortController();
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const replacedUrl = service_base_url + "getMatchingJobs?taskerId=" + 1;

    getAPI(replacedUrl, token, abortController)
      .then((data) => {
        console.log("Response received = " + JSON.stringify(data.data));
        //setData(data.data.matches);
        //processNLoadData(data.data, expressions, dispatch, variableValues, fnc);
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
          pageSize: 1,
        }}
        renderItem={(item, index) => (
          <List.Item style={{ background: "white" }}>
            <List.Item.Meta
              style={{ paddingLeft: 10 }}
              avatar={
                <Avatar
                  src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
                />
              }
              title={
                <a
                  style={{ fontWeight: "bold", fontSize: 16 }}
                  href="https://ant.design"
                >
                  {item.title}
                </a>
              }
              description={
                <Flex vertical={true}>
                  <div>{item.description}</div>
                  <div style={{ fontSize: 16, marginTop: 5 }}>
                    {"Budget: " + item.budget}
                  </div>
                </Flex>
              }
            />
            <Flex style={{ marginRight: 10 }} align="center" vertical={false}>
              <div style={{ marginRight: 10 }}>{item.paymentType}</div>
              <img style={{ marginRight: 10 }} src={divider}></img>
              <a style={{ marginRight: 10 }}>Message</a>
              <img style={{ marginRight: 10 }} src={divider}></img>
              <a style={{ marginRight: 10 }}>Details</a>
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
