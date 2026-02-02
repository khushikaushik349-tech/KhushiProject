import React, { Component } from "react";
import "./index.css";

class Form extends Component {
  state = {
    name: "",
    email: "",
    id: "",
    password: "",
    showPassword: false,
    errors: {},
    submitted: null
  };

  validate = () => {
    const errors = {};
    const { name, email, id, password } = this.state;

    if (!name.trim()) errors.name = "Name is required";
    if (!email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email))
      errors.email = "Invalid email";

    if (!id.trim()) errors.id = "ID is required";
    if (!password.trim())
      errors.password = "Password is required";

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (!this.validate()) return;

    const { name, email, id } = this.state;

    this.setState({
      submitted: { name, email, id },
      name: "",
      email: "",
      id: "",
      password: "",
      errors: {}
    });
  };

  render() {
    const {
      name,
      email,
      id,
      password,
      showPassword,
      errors,
      submitted
    } = this.state;

    return (
      <div className="form-wrapper">
        <div className="form-card">
          <h2>User Form</h2>

          <form onSubmit={this.handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                value={name}
                onChange={(e) =>
                  this.setState({ name: e.target.value })
                }
              />
              {errors.name && (
                <div className="error-text">{errors.name}</div>
              )}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                value={email}
                onChange={(e) =>
                  this.setState({ email: e.target.value })
                }
              />
              {errors.email && (
                <div className="error-text">{errors.email}</div>
              )}
            </div>

            <div className="form-group">
              <label>ID</label>
              <input
                value={id}
                onChange={(e) =>
                  this.setState({ id: e.target.value })
                }
              />
              {errors.id && (
                <div className="error-text">{errors.id}</div>
              )}
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-row">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) =>
                    this.setState({ password: e.target.value })
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    this.setState({ showPassword: !showPassword })
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <div className="error-text">
                  {errors.password}
                </div>
              )}
            </div>

            <button className="submit-btn" type="submit">
              Submit
            </button>
          </form>

          {submitted && (
            <div className="submitted-box">
              <strong>Submitted Data</strong>
              <p>Name: {submitted.name}</p>
              <p>Email: {submitted.email}</p>
              <p>ID: {submitted.id}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default Form;