import { BrowserRouter,Routes,Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import UserCreate from "./pages/Admin/UserCreate"
import Clinic from "./pages/Admin/Clinic"
import UserList from "./pages/Admin/UserList"
import BookAppointment from "./pages/Patient/BookAppointment"
import MyAppointment from "./pages/Patient/MyAppointment"
import AppointmentDetails from "./pages/Patient/AppointmentDetails"

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/admin/create-user" element={<UserCreate />} />
<Route path="/admin/users" element={<UserList/>}/>
<Route path="/admin/clinic" element={<Clinic/>}/>
<Route path="/book" element={<BookAppointment/>}/>
<Route path="/my-appointments" element={<MyAppointment/>}/>
<Route path="/appointments/:id" element={<AppointmentDetails />} />



</Routes>

</BrowserRouter>

)

}

export default App