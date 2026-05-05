import React from "react";

export default function Table({ data, children }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th colSpan={2}>{children}</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(data).map(([key, value], index) => (
          <tr key={index} className="row">
            <td className="left-col">{key}</td>
            <td className="right-col">{value ? value : "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
