import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  title: "",
  subTitle: "",
  personInfo: {
    name: "",
    userName: "",
    emailAddress: "",
    phone: "",
    website: "",
  },
  address: {
    street: "",
    doorNo: "",
    city: "",
    zipcode: "",
  },
  company: {
    companyName: "",
    catchPhase: "",
    bussinessSummary: "",
  },
};

const formSlicer = createSlice({
  name: "userInformation",
  initialState,
  reducers: {
    setPersonalInfo: (state, action) => {
      state.personInfo = { ...state.personInfo, ...action.payload };
    },
    setAddress: (state, action) => {
      state.address = { ...state.address, ...action.payload };
    },
    setCompany: (state, action) => {
      state.company = { ...state.company, ...action.payload };
    },
    setUserData: (state, action) => {
      return { ...state, ...action.payload };
    },
    setClear: (state, action) => {
      state[action.payload] = initialState[action.payload];
    },
    setTitle: (state, action) => {
      state.title = action.payload;
    },
    setSubtitle: (state, action) => {
      state.subTitle = action.payload;
    },
    setClearAll: () => initialState,
  },
});

export const {
  setAddress,
  setCompany,
  setPersonalInfo,
  setClear,
  setTitle,
  setSubtitle,
  setUserData,
  setClearAll,
} = formSlicer.actions;

export default formSlicer.reducer;
