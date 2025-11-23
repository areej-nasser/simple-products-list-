import { useState } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const usernameRegex = /^\S+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    name: "",
    username: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const validate = (values) => {
    const errs = {};
    if (!values.email) errs.email = "Email is required";
    else if (!emailRegex.test(values.email))
      errs.email = "Invalid email address";

    if (!values.name) errs.name = "Name is required";

    if (!values.username) errs.username = "Username is required";
    else if (!usernameRegex.test(values.username))
      errs.username = "Username must not contain spaces";

    if (!values.password) errs.password = "Password is required";
    else if (!passwordRegex.test(values.password))
      errs.password =
        "Password must be at least 8 characters and include uppercase, lowercase, a digit and a special character";

    if (!values.confirm) errs.confirm = "Confirm password is required";
    else if (values.confirm !== values.password)
      errs.confirm = "Passwords do not match";

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    if (submitted) {
      setErrors(validate({ ...form, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      const data = {
        email: form.email,
        name: form.name,
        username: form.username,
        password: form.password,
      };
      alert(`Form submitted successfully:${JSON.stringify(data)}`);
      navigate("/");
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 mb-5">
      <div
        className="card shadow-sm p-4"
        style={{ maxWidth: "600px", width: "100%" }}
      >
        <h2 className="card-title text-center mb-4">Register</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              className={`form-control ${errors.username ? "is-invalid" : ""}`}
            />
            {errors.username && (
              <div className="invalid-feedback">{errors.username}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="confirm" className="form-label">
              Confirm Password
            </label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              value={form.confirm}
              onChange={handleChange}
              className={`form-control ${errors.confirm ? "is-invalid" : ""}`}
            />
            {errors.confirm && (
              <div className="invalid-feedback">{errors.confirm}</div>
            )}
          </div>

          <button type="submit" className="btn btn-dark w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
