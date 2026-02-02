import React, { Component } from "react";
import "./index.css";

class Timer extends Component {
  state = {
    inputTime: 10,
    remaining: 10000, // ms
    status: "Idle" // Idle | Running | Paused | Completed
  };

  timerId = null;

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  start = () => {
    if (this.timerId || this.state.status === "Completed") return;

    this.setState(
      {
        remaining: this.state.inputTime * 1000,
        status: "Running"
      },
      this.runTimer
    );
  };

  runTimer = () => {
    this.timerId = setInterval(() => {
      this.setState(
        (prev) => ({ remaining: prev.remaining - 10 }),
        () => {
          if (this.state.remaining <= 0) {
            clearInterval(this.timerId);
            this.timerId = null;
            this.setState({ remaining: 0, status: "Completed" });
          }
        }
      );
    }, 10);
  };

  pause = () => {
    clearInterval(this.timerId);
    this.timerId = null;
    this.setState({ status: "Paused" });
  };

  resume = () => {
    if (this.timerId) return;
    this.setState({ status: "Running" }, this.runTimer);
  };

  reset = () => {
    clearInterval(this.timerId);
    this.timerId = null;
    this.setState({
      remaining: this.state.inputTime * 1000,
      status: "Idle"
    });
  };

  formatTime = (ms) => {
    const sec = Math.floor(ms / 1000);
    const milli = ms % 1000;
    return `${sec}s ${milli}ms`;
  };

  render() {
    const { inputTime, remaining, status } = this.state;

    return (
      <div className="timer-wrapper">
        <div className="timer-card">
          <h2>Timer</h2>

          <input
            className="timer-input"
            type="number"
            min="1"
            disabled={status === "Running"}
            value={inputTime}
            onChange={(e) =>
              this.setState({ inputTime: Number(e.target.value) })
            }
          />

          <div className="timer-time">
            {this.formatTime(remaining)}
          </div>

          <div className="timer-status">{status}</div>

          <div className="timer-controls">
            <button
              className="timer-btn primary"
              onClick={this.start}
              disabled={status === "Running"}
            >
              Start
            </button>

            <button
              className="timer-btn"
              onClick={this.pause}
              disabled={status !== "Running"}
            >
              Pause
            </button>

            <button
              className="timer-btn"
              onClick={this.resume}
              disabled={status !== "Paused"}
            >
              Resume
            </button>

            <button
              className="timer-btn danger"
              onClick={this.reset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Timer;