import React from "react";
import Dashboard from "./pages/Dashboard";
import { Route, Routes } from "react-router-dom";
import AllJobs from "./pages/AllJobs";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";
import TaskDetails from "./pages/TaskDetails";
import ProgressPage from "./pages/ProgressPage";
import ProfilePage from "./pages/ProfilePage";

const App = () => {
  return (
    <div style={{ height: "100%" }}>
      <Routes>
        <Route path="/" element={<Dashboard></Dashboard>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/alljobs" element={<AllJobs></AllJobs>}></Route>
        <Route path="/tasks" element={<Tasks></Tasks>}></Route>
        <Route
          path="/taskdetails"
          element={<TaskDetails></TaskDetails>}
        ></Route>
        <Route path="/progress" element={<ProgressPage></ProgressPage>}></Route>
        <Route path="/profile" element={<ProfilePage></ProfilePage>}></Route>
      </Routes>
    </div>
  );
};
export default App;
