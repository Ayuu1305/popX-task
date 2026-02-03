import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No real validation needed - just navigate to profile
    navigate("/profile");
  };

  return (
    <div className="page-wrapper">
      <div style={{ marginTop: "40px" }}>
        <h1>Signin to your PopX account</h1>
        <p style={{ marginBottom: "40px", marginTop: "12px" }}>
          Enter your credentials to access your account
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div style={{ marginTop: "40px" }}>
          <Button type="submit" variant="primary">
            Login
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Login;
