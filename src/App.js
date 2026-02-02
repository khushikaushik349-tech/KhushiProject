import React, { Component } from "react";

import Navbar from "./components/Navbar";
import TodoApp from "./components/TodoApp";
import Form from "./components/Form";
import Progress from "./components/Progress";
import Timer from "./components/Timer";
import Search from "./components/Search";

class App extends Component {
  state = {
    currentPage: "Todo"
  };

  renderPage = () => {
    switch (this.state.currentPage) {
      case "Todo":
        return <TodoApp />;
      case "Form":
        return <Form />;
      case "Progress":
        return <Progress />;
      case "Timer":
        return <Timer />;
      case "Search":
        return <Search />;
      default:
        return <TodoApp />;
    }
  };

  render() {
    return (
      <>
        <Navbar
          current={this.state.currentPage}
          onChange={(page) =>
            this.setState({ currentPage: page })
          }
        />

        {this.renderPage()}
      </>
    );
  }
}

export default App;
