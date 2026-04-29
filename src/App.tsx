import { BrowserRouter, Route, Routes } from "react-router-dom";
import Competition from "./pages/Competition";
import Homepage from "./pages/Homepage";
import Seminar from "./pages/Seminar";
import Talkshow from "./pages/Talkshow";
import Workshop from "./pages/Workshop";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import LoginForm from "./pages/LoginForm";
import RegisterForm  from "./pages/RegisterForm";

function App() {
  return (
   <BrowserRouter>

   <Routes>
    <Route element={<MainLayout />}>
    <Route path="/" element={<Homepage/>} />
    <Route path="/competition" element={<Competition />} />
    <Route path="/seminar" element={<Seminar />} />
    <Route path="/workshop" element={<Workshop />} />
    <Route path="/talkshow" element={<Talkshow />} />
    
    {/* untuk login dan register */}
    <Route element={<AuthLayout/>}>
    <Route path="/login" element={<LoginForm />} />
    <Route path="/register" element={<RegisterForm />} />

    </Route>
     
    </Route>
   </Routes>
  </BrowserRouter>
   
  );
}

export default App;