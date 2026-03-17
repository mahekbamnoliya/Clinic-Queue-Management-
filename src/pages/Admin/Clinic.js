import api from "../../utils/axios";

function Clinic(){
    const user = JSON.parse(localStorage.getItem("user"));
    return(
        <div>
<h3>Clinic Info</h3>
<p>{user.clinicName}</p>
<p>{user.clinicCode}</p>
</div>
    )
}
export default Clinic