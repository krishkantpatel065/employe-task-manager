import React from "react";

const TaskList = () => {
  return (
    <div
      id="taskbar"
      className="h-[55%] overflow-y-auto flex items-center flex-nowrap justify-start gap-5 w-full py-5 mt-10 "
    >
      <div className="flex shrink-0 h-full p-5 w-[300px] bg-red-300 rounded-xl">
        <div className=" flex ">
          <h3 className="bg-red-900 px-3 py-1 rounded-sm">HIGH</h3>
          <h4>20 feb 2024</h4>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
