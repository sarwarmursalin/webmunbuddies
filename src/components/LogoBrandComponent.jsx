import { Flex } from "antd";
import logo from "../assets/logo.svg";

const LogoBrandComponent = () => {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f8f8f8" }}>
      <Flex
        vertical={false}
        style={{
          width: "100%",
          paddingLeft: 20,
          paddingTop: 20,
          paddingBottom: 20,
          background: "#FFFFFF",
        }}
        align="center"
      >
        <img src={logo} style={{ width: 32, height: 32 }}></img>
        <div style={{ marginLeft: 5, color: "#1890FF" }}>MUNBuddies</div>
      </Flex>
    </div>
  );
};
export default LogoBrandComponent;
