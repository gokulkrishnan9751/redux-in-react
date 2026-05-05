import React, { useEffect } from "react";
import Dialog from "../../component/ui/Dialog";
import Button from "../../component/ui/Button";
import FieldSet from "../../component/ui/FieldSet";
import { useDispatch, useSelector } from "react-redux";
import { setPersonalInfo, setTitle, setSubtitle, setClear } from "../../features/formSlicer";
import { useNavigate } from "react-router-dom";

export default function UserDetail() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.form.personInfo);
  useEffect(() => {
    dispatch(setTitle("Who are you?"));
    dispatch(setSubtitle("Start with the basics — name, username, and how to reach you"));  
  },[])
  return (
    <div>
      <FieldSet
        title={"Name"}
        value={userData.name}
        onChange={(e) => {
          dispatch(setPersonalInfo({ name: e.target.value }));
        }}
      />
      <FieldSet
        title={"User Name"}
        value={userData.userName}
        onChange={(e) => {
          dispatch(setPersonalInfo({ userName: e.target.value }));
        }}
      />
      <FieldSet
        title={"Email Address"}
        value={userData.emailAddress}
        onChange={(e) => {
          dispatch(setPersonalInfo({ emailAddress: e.target.value }));
        }}
      />
      <FieldSet
        title={"Phone No"}
        value={userData.phone}
        onChange={(e) => {
          dispatch(setPersonalInfo({ phone: e.target.value }));
        }}
      />
      <FieldSet
        title={"Website"}
        value={userData.website}
        onChange={(e) => {
          dispatch(setPersonalInfo({ website: e.target.value }));
        }}
      />
      <div className="buttons">
        <Button type={"back"} onClick={() => dispatch(setClear("personInfo"))}>Clear</Button>
      <Button type={"next"} onClick={() => navigate('/address')}>Next</Button>
      </div>
    </div>
  );
}
