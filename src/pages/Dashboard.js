import { ROLES } from "../utils/roles";
import { NavLink, useNavigate } from "react-router-dom";



function Dashboard() {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");
    return (
        <>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">Navbar</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <a class="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Link</a>
                            </li>
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Dropdown
                                </a>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item" href="#">Action</a></li>
                                    <li><a class="dropdown-item" href="#">Another action</a></li>

                                    <li><a class="dropdown-item" href="#">Something else here</a></li>
                                </ul>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link disabled" aria-disabled="true">Disabled</a>
                            </li>
                        </ul>
                        <form class="d-flex" role="search">
                            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button class="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>

            <div>
                <h2>Dashboard</h2>

                {role === ROLES.ADMIN && (
                    <div>
                        <h3>Admin Panel</h3>
                        <button onClick={() => navigate("/admin/users")}>Manage Users</button>
                        <button onClick={() => navigate("/admin/clinic")}>Clinic Info</button>
                        <button onClick={() => navigate("/admin/create-user")}>
                            Create User
                        </button>

                    </div>
                )}

                {role === ROLES.PATIENT && (
                    <div>
                        <h3>PATIENT Panel</h3>

                        <button onClick={() => navigate("/book")}>
                            Book Appointment
                        </button>

                        <button onClick={() => navigate("/my-appointments")}>
                            My Appointments
                        </button>

                        <button onClick={() => navigate("/my-prescriptions")}>
                            My Prescriptions
                        </button>
                    </div>
                )}

                {role === ROLES.RECEPTIONIST && (
                    <div>
                        <h3>RECEPTIONIST Panel</h3>
                        <button onClick={() => navigate("/queue")}>Daily Queue</button>
                    </div>
                )}

                {role === ROLES.DOCTOR && (
                    <div>
                        <h3>DOCTOR Panel</h3>
                        <button onClick={() => navigate("/doctor-queue")}>Doctor Queue</button>
                    </div>
                )}

            </div>
        </>

    )

}
export default Dashboard;