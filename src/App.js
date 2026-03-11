import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import BuilderPage from "./pages/BuilderPage";

function App(){

return(

<Router>

<Routes>

<Route path="/" element={<HomePage />} />

<Route path="/login" element={<Login />} />

<Route path="/signup" element={<Signup />} />

<Route path="/builder" element={<BuilderPage />} />

</Routes>

</Router>

)

}

export default App;