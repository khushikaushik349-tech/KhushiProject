import React, { Component } from "react";
import "./index.css";

class Progress extends Component {
  state = {
    values: [30, 55, 80]
  };

  handleChange = (index, value) => {
    let num = parseInt(value, 10);
    if (isNaN(num)) num = 0;
    if (num < 0) num = 0;
    if (num > 100) num = 100;

    const updated = [...this.state.values];
    updated[index] = num;
    this.setState({ values: updated });
  };

  getAverage = () => {
    const sum = this.state.values.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.state.values.length);
  };

  getColor = (value) => {
    if (value < 40) return "rgba(231, 76, 60, 0.9)";
    if (value > 70) return "rgba(46, 204, 113, 0.9)";
    return "rgba(241, 196, 15, 0.9)";
  };

  render() {
    const { values } = this.state;
    const average = this.getAverage();

    return (
      <div className="progress-wrapper">
        <div className="progress-card">
          <h2>Progress</h2>

          <div className="progress-inputs">
            {values.map((val, index) => (
              <input
                key={index}
                type="number"
                value={val}
                onChange={(e) =>
                  this.handleChange(index, e.target.value)
                }
              />
            ))}
          </div>

          {/* MAIN BAR */}
          <div className="main-bar">
            <div
              className="main-fill"
              style={{
                width: `${average}%`,
                background: this.getColor(average)
              }}
            >
              {average}%
            </div>
          </div>

          {/* SUB BARS */}
          <div className="sub-bars">
            {values.map((val, index) => (
              <div key={index} className="sub-bar">
                <div
                  className="sub-fill"
                  style={{
                    width: `${val}%`,
                    background: this.getColor(val)
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

export default Progress;