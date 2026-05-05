import React, {useEffect}from "react";
import Dialog from "../../component/ui/Dialog";
import { useDispatch, useSelector } from "react-redux";
import FieldSet from "../../component/ui/FieldSet";
import { setCompany, setTitle, setSubtitle, setClear } from "../../features/formSlicer";
import { useNavigate } from "react-router-dom";
import Button from "../../component/ui/Button";

export default function Company() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const companyData = useSelector((state) => state.form.company);

    useEffect(() => {
      dispatch(setTitle("Your Company"));
      dispatch(setSubtitle("Tell us about the organization you belong to"));  
    },[])
  return (
    <div>
      <FieldSet
        title="Company Name"
        value={companyData.companyName}
        onChange={(e) => {
          dispatch(setCompany({ companyName: e.target.value }));
        }}
      />
      <FieldSet
        title="Catch Phase"
        value={companyData.catchPhase}
        onChange={(e) => {
          dispatch(setCompany({ catchPhase: e.target.value }));
        }}
      />
      <FieldSet
        title="Bussiness Summary"
        value={companyData.bussinessSummary}
        onChange={(e) => {
          dispatch(setCompany({ bussinessSummary: e.target.value }));
        }}
      />
     <div className="buttons">
       <Button type={"back"} onClick={() => {navigate(-1)}}>Back</Button>
       <div className="sub-btns">
          <Button type={"back"} onClick={() => dispatch(setClear("company"))}>Clear</Button>
          <Button type={"next"} onClick={() => {navigate('/preview')}}>Next</Button>
       </div>
     </div>

    </div>
  );
}
