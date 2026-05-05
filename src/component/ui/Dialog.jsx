import React, {useEffect} from "react";
import { Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setUserData } from "../../features/formSlicer";

export default function Dialog() {
  const title = useSelector((state) => state.form.title);
  const subTitle = useSelector((state) => state.form.subTitle);
  const formData = useSelector((state) => state.form);
  const dispatch = useDispatch()
  
  useEffect(() => {
    const profileData = localStorage.getItem("profileData");
    if (profileData) {
      dispatch(setUserData(JSON.parse(profileData)));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("profileData", JSON.stringify(formData))
  },[formData])

  return (
    <div className="dialog">
      <div className="dialog-header">
        <h2>{title}</h2>
        <p>{subTitle}</p>
      </div>
      <Outlet />
    </div>
  );
}
