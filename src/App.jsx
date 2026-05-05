import "./styles/App.css";
import Dialog from "./component/ui/Dialog";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Address from "./pages/form/address";
import UserDetail from "./pages/form/userDetail";
import Company from "./pages/form/company";
import store from "./app/store";
import Preview from "./pages/form/preview";
import { Provider } from "react-redux";
import Nav from "./component/layout/nav";
import HomePage from "./pages/homePage";
import ProfilePage from "./pages/profilePage";
import Submitted from "./pages/form/submitted";

function App() {
  return (
    <BrowserRouter Provider={store}>
      <Routes>
        <Route path="/" element={<Dialog />}>
          <Route index element={<UserDetail />}></Route>
          <Route path="address" element={<Address />}></Route>
          <Route path="companydetails" element={<Company />}></Route>
          <Route path="preview" element={<Preview />}></Route>
          <Route path="submited" element={<Submitted />}></Route>
        </Route>
        <Route path="/user" element={<Nav />}>
          <Route index element={<ProfilePage />}></Route>
          <Route path="home" element={<HomePage />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
