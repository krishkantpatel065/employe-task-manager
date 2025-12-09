import React from "react";
import Header from "../other/Header";
import TaskNumber from "../other/TaskNumber";
import TaskList from "../TaskList/TaskList";
const EmployeeDashboard = () => {
  const name = JSON.parse(localStorage.getItem("l"));
  return (
    <>
      <div className="p-4 h-screen bg-[#1C1C1C]">
        <Header />
        <TaskNumber/>
        <TaskList/>
      </div>
    </>
  );
};

export default EmployeeDashboard;
