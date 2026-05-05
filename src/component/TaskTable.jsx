import React from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../features/taskReducer";

export default function TaskTable({ data }) {
  const dispatch = useDispatch();
  if(!data || data.length === 0) {
    return <p>No tasks available</p>
  }
    const headers = Object.keys(data[0] || []);

  return (
    <table border="1">
      <thead>
        <tr>
          {headers.map((key) => (
            <th key={key}>{key}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={row.id}>
            {headers.map((key) => (
              <td key={key}>{row[key]}</td>
            ))}
            <td>
              <button
                onClick={() =>
                  dispatch(toggleTask(row.id))
                }
              >
                completed
              </button>
            </td>
            <td>
              <button
                onClick={() =>
                  dispatch(deleteTask(row.id))
                }
              >
                delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
