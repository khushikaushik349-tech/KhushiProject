import React, { Component } from "react";
import "./index.css";

class Navbar extends Component {
  render() {
    const { current, onChange } = this.props;

    const menus = [
      "Todo",
      "Form",
      "Progress",
      "Timer",
      "Search"
    ];

    return (
      <nav className="navbar">
        <h2 className="navbar-logo">Intern Project</h2>

        <ul className="navbar-menu">
          {menus.map((item) => (
            <li
              key={item}
              className={current === item ? "active" : ""}
              onClick={() => onChange(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>
    );
  }
}

export default Navbar;
