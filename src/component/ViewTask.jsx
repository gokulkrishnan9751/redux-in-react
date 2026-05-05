import React from "react";
import { useSelector } from "react-redux";
import TaskTable from "./TaskTable";

export default function ViewTask() {
  const taskList = useSelector((state) => state.tasks.tasks);
  return (
    <div>
      <TaskTable data={taskList}></TaskTable>
    </div>
  );
}
