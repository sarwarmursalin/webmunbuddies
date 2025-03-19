import React from "react";
import Dashboard from "./pages/Dashboard";
import { Route, Routes } from "react-router-dom";
import AllJobs from "./pages/AllJobs";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";

const App = () => {
  return (
    <div style={{ height: "100%" }}>
      <Routes>
        <Route path="/" element={<Dashboard></Dashboard>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/alljobs" element={<AllJobs></AllJobs>}></Route>
        <Route path="/tasks" element={<Tasks></Tasks>}></Route>
      </Routes>
    </div>
  );
};
export default App;
