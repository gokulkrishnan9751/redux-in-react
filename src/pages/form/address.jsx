import React, { useEffect, useState } from "react";
import FieldSet from "../../component/ui/FieldSet";
import { useSelector, useDispatch } from "react-redux";
import { setAddress, setTitle, setSubtitle } from "../../features/formSlicer";
import { useNavigate } from "react-router-dom";
import Button from "../../component/ui/Button";
import { setClear, setClearAll } from "../../features/formSlicer";

export default function Address() {
  const formData = useSelector((state) => state.form.address);
  const [errMsg, setErrMsg] = useState({})

  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setTitle("Where Are You ?"));
    dispatch(
      setSubtitle("Enter your address details for location-based features"),
    );
  }, []);

  function handleNext() {
    for (const [key, value] of formData) {
      if(!value) {
        setErrMsg((prev) => prev)
      }
    }
  }

  return (
    <div>
      <FieldSet
        title="Street"
        value={formData.street}
        onChange={(e) => dispatch(setAddress({ street: e.target.value }))}
      />

      <FieldSet
        title="Door No"
        value={formData.doorNo}
        onChange={(e) => dispatch(setAddress({ doorNo: e.target.value }))}
      />

      <FieldSet
        title="City"
        value={formData.city}
        onChange={(e) => dispatch(setAddress({ city: e.target.value }))}
      />

      <FieldSet
        title="Zip Code"
        value={formData.zipcode}
        onChange={(e) => dispatch(setAddress({ zipcode: e.target.value }))}
      />
      <div className="buttons">
        <Button type={"back"} onClick={() => navigate(-1)}>
          Back
        </Button>
        <div className="sub-btns"> 
          <Button type={"back"} onClick={() => dispatch(setClear("address"))}>Clear</Button>
          <Button type={"next"} onClick={() => navigate("/companydetails")}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
