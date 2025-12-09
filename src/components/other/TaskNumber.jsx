import React from "react";

const TaskNumber = () => {
  return (
    <div className="flex mt-10 justify-between gap-5 screen">
      <div className="py-3 px-9 rounded-xl w-[45%] bg-amber-300">
        <h2 className="text-3xl">0</h2>
        <h3 className="text-xl font-medium"> New Task</h3>
      </div>
      <div className="py-3 px-9 rounded-xl w-[45%] bg-red-300">
        <h2 className="text-3xl">3</h2>
        <h3 className="text-xl font-medium">Completed</h3>
      </div>
      <div className="py-3 px-9 rounded-xl w-[45%] bg-blue-300">
        <h2 className="text-3xl">0</h2>
        <h3 className="text-xl font-medium">Accepted</h3>
      </div>
      <div className="py-3 px-9 rounded-xl w-[45%] bg-green-300">
        <h2 className="text-3xl">1</h2>
        <h3 className="text-xl font-medium">Failed</h3>
      </div>
    </div>
  );
};

export default TaskNumber;
