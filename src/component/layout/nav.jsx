import React, { useEffect } from "react";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { setUserData } from "../../features/formSlicer";
import { useDispatch } from "react-redux";

export default function Nav() {
  const navigate = useNavigate();
  const dispatch = useDispatch()

  return (
    <>
      <nav>
        <NavLink to={"/home"}>Home</NavLink>
        <NavLink to={"/user"}>Profile</NavLink>
        <NavLink to={"/"}>Log Out</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
