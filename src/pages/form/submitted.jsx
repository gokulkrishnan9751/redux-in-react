import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setTitle, setSubtitle } from '../../features/formSlicer'

export default function Submitted() {
    const dispatch = useDispatch()
    const userName = useSelector((state) => state.form.personInfo.userName)
    useEffect(() => {
        dispatch(setTitle("Review & confirm"))
        dispatch(setSubtitle("Everything looks right? Go ahead and submit"))
    },[])
  return (
    <div style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
        <div style={{height:"100px", width:"100px", borderRadius: "50%", backgroundColor:"rgb(233, 245, 238)", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
            <div style={{height:"70px", width:"70px", borderRadius: "50%", backgroundColor:"rgb(209, 227, 217)", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", fontSize:"1.5rem", color:"rgb(45, 107, 79)"}}>✔</div>
        </div>
        <div style={{padding:"20px 30px", fontSize:"2rem", fontWeight:"600"}}>Profile Saved</div>
        <div style={{fontSize:"1rem", fontWeight:"500", color:"rgb(122, 116, 108)", paddingBottom:"10px"}}>Welcome {userName ? userName : "Guest"}</div>
        <div style={{fontSize:"1rem", fontWeight:"500", color:"rgb(122, 116, 108)"}}>Your Profile has been saved successfully</div>
    </div>
  )
}   
