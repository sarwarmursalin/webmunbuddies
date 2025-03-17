import { Calendar, theme } from "antd";

const MilestoneComponent = () => {
  const { token } = theme.useToken();
  const wrapperStyle = {
    width: 300,
    marginTop: 20,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
  };

  return (
    <div style={wrapperStyle}>
      <Calendar fullscreen={false} />
    </div>
  );
};
export default MilestoneComponent;
