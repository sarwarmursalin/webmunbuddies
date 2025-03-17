import { Card, Col, Flex, Row, Statistic } from "antd";
import completed from "../assets/completed.svg";
import pending from "../assets/pending.svg";
import inprogress from "../assets/inprogress.svg";

const TaskStatisticComponent = () => {
  return (
    <Row gutter={16} style={{ width: "100%", margin: 20 }}>
      <Col span={6}>
        <Card variant="borderless">
          <Statistic
            title={
              <Flex vertical={false} align="center">
                <img src={completed}></img>
                <div style={{ marginLeft: 5 }}>Completed task</div>
              </Flex>
            }
            value={20}
            valueStyle={{
              color: "#52c41a",
            }}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card variant="borderless">
          <Statistic
            title={
              <Flex vertical={false} align="center">
                <img src={pending}></img>
                <div style={{ marginLeft: 5 }}>Pending task</div>
              </Flex>
            }
            value={9}
            valueStyle={{
              color: "#faad15",
            }}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card variant="borderless">
          <Statistic
            title={
              <Flex vertical={false} align="center">
                <img src={inprogress}></img>
                <div style={{ marginLeft: 5 }}>Task in progress</div>
              </Flex>
            }
            value={12}
            valueStyle={{
              color: "#ff4c4e",
            }}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card variant="borderless">
          <Statistic
            title="Profile rating"
            value={4.6}
            precision={1}
            valueStyle={{
              color: "#cf1322",
            }}
          />
        </Card>
      </Col>
    </Row>
  );
};
export default TaskStatisticComponent;
