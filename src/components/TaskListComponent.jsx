import { Flex, Table } from "antd";
import { createStyles } from "antd-style";
import { dateFormats, formatDate } from "../utils/dateFormatHandler";
import completed from "../assets/completed.svg";
import pending from "../assets/pending.svg";
import inprogress from "../assets/inprogress.svg";
import { useNavigate } from "react-router-dom";

const useStyle = createStyles(({ css, token }) => {
  const { antCls } = token;
  return {
    customTable: css`
      ${antCls}-table {
        ${antCls}-table-container {
          ${antCls}-table-body,
          ${antCls}-table-content {
            scrollbar-width: thin;
            scrollbar-color: #eaeaea transparent;
            scrollbar-gutter: stable;
          }
        }
      }
    `,
  };
});

const TaskListComponent = () => {
  const { styles } = useStyle();
  const navigate = useNavigate();

  function handleTitleClick(record) {
    navigate("/progress");
  }

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      width: 200,
      render: (value, record, index) => {
        return (
          <a href="#" onClick={handleTitleClick(record)}>
            {value}
          </a>
        );
      },
    },
    {
      title: "Start date",
      dataIndex: "start_date",
      width: 150,
      render: (record) => {
        return formatDate(record.start_date, dateFormats.ddMMMyyyy_mon);
      },
    },
    {
      title: "End date",
      dataIndex: "end_date",
      width: 150,
      render: (record) => {
        return formatDate(record.end_date, dateFormats.ddMMMyyyy_mon);
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 150,
      render: (status) => {
        if (status === "Success") {
          return (
            <Flex vertical={false} gap="small">
              <img src={completed}></img>
              <div>{status}</div>
            </Flex>
          );
        } else if (status === "Pending") {
          return (
            <Flex vertical={false} gap="small">
              <img src={pending}></img>
              <div>{status}</div>
            </Flex>
          );
        } else if (status === "In Progress") {
          return (
            <Flex vertical={false} gap="small">
              <img src={inprogress}></img>
              <div>{status}</div>
            </Flex>
          );
        } else {
          return (
            <Flex vertical={false} gap="small">
              <img src={completed}></img>
              <div>{status}</div>
            </Flex>
          );
        }
      },
    },
    {
      title: "Action",
      render: () => {
        return (
          <Flex vertical={false} gap="middle">
            <a>Progress</a>
            <a>Message</a>
            <a>Delete</a>
          </Flex>
        );
      },
    },
  ];

  const dataSource = [];
  // Array.from({
  //   length: 100,
  // }).map((_, i) => ({
  //   key: i,
  //   title: `Edward King ${i}`,
  //   start_date: new Date(),
  //   end_date: new Date(),
  //   status: "Success",
  // }));

  return (
    <Flex vertical={true} style={{ margin: 20 }}>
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
        Task List
      </div>
      <Table
        bordered={true}
        className={styles.customTable}
        columns={columns}
        dataSource={dataSource}
        pagination={{
          pageSize: 50,
        }}
        scroll={{
          y: 55 * 5,
        }}
      />
    </Flex>
  );
};
export default TaskListComponent;
