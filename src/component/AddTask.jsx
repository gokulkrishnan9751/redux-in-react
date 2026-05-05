import { useDispatch } from "react-redux";
import { useState } from "react";
import { addTask } from "../features/taskReducer";

export default function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();   

  function handleAddTask() {
    dispatch(addTask(text));
    setText("");
  }
  return (
    <div>
      <label>Add Task</label>
      <input type="text" onChange={(e) => {setText(e.target.value)}}/>
      <button onClick={handleAddTask}>Add</button>
    </div>
  );
}
