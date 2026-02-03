import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <div className="text-center">
        <h1 style={{ marginTop: "60px", marginBottom: "20px" }}>
          Welcome to PopX
        </h1>
        <p
          style={{ marginBottom: "40px", fontSize: "15px", lineHeight: "1.8" }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
      </div>

      <div style={{ marginTop: "80px" }}>
        <Button variant="primary" onClick={() => navigate("/signup")}>
          Create Account
        </Button>

        <div style={{ marginTop: "16px" }}>
          <Button variant="secondary" onClick={() => navigate("/login")}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
