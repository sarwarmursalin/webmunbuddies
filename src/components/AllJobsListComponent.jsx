import { Avatar, Flex, List } from "antd";
import divider from "../assets/divider.svg";
import dotmore from "../assets/dotmore.svg";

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

const AllJobsListComponent = () => {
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
