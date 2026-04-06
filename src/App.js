// App.js
import Header from "./copmponents/Header/Header";

import { Route, Routes } from "react-router-dom";
import Shop from "./copmponents/Header/Shop/Shop";
import Main from "./copmponents/Main/Main";
import Profile from "./copmponents/profile/Profile";
import Buy from "./copmponents/BuyWindow/Buy";

export default function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path='/' element={<Main/>}></Route>
                <Route path='/shop' element={<Shop/>}></Route>
                <Route path='/profile' element={<Profile/>}></Route>
                <Route path='/cart' element={<Buy/>}></Route>
            </Routes>


        </>
    );
}