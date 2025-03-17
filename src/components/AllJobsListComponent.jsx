import { Avatar, Flex, List } from "antd";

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
  },
  {
    title: "Looking for technician",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "1500$",
  },
  {
    title: "Looking for plumber",
    description:
      "Ant Design, a design language for background applications, is refined by Ant UED Team.",
    budget: "25$/hr",
  },
];

const AllJobsListComponent = () => {
  return (
    <Flex vertical={true} style={{ width: 800, margin: 20 }}>
      <div style={{ padding: 10, background: "white", fontWeight: "bold" }}>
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
              title={<a href="https://ant.design">{item.title}</a>}
              description={
                <Flex vertical={true}>
                  <div>{item.description}</div>
                  <div>{"Budget: " + item.budget}</div>
                </Flex>
              }
            />
            <div style={{ marginRight: 10 }}>
              <a>Reply</a>
            </div>
          </List.Item>
        )}
      />
    </Flex>
  );
};
export default AllJobsListComponent;
