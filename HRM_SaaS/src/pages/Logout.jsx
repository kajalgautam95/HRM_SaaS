import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Future me localStorage/sessionStorage clear kar sakte ho
    // localStorage.removeItem("token");

    alert("Logout Successfully!");

    navigate("/");
  }, [navigate]);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "24px",
        fontWeight: "bold",
      }}
    >
      Logging out...
    </div>
  );
}

export default Logout;
