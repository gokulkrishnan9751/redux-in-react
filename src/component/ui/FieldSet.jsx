import React from "react";

export default function FieldSet({ title, type, onChange, value, errMsg }) {
  return (
    <div className="field-set">
      <label>{title}</label>
      <input type={type} onChange={onChange} value={value }/>
      <label className="err-msg"></label>
    </div>
  );
}
