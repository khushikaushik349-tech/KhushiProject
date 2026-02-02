import React, { Component } from "react";
import "./index.css";

class Search extends Component {
  state = {
    query: ""
  };

  names = [
    "shiva saroha",
    "tanu khokhar",
    "Anjali khokhar",
    "Rohit sharma",
    "tanu mehra",
    "mansi saroha",
    "Ananya",
    "Deepanshi Duhoon",
    "Arnav kaushik"
  ];

  highlightText = (text, query) => {
    if (!query) return text;

    const parts = text.split(
      new RegExp(`(${query})`, "gi")
    );

    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="search-highlight">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  render() {
    const { query } = this.state;

    const filtered = this.names.filter((name) =>
      name.toLowerCase().includes(query.toLowerCase())
    );

    return (
      <div className="search-wrapper">
        <div className="search-card">
          <h2>Live Search</h2>

          <input
            className="search-input"
            type="text"
            placeholder="Search names..."
            value={query}
            onChange={(e) =>
              this.setState({ query: e.target.value })
            }
          />

          <div className="search-count">
            Results: {filtered.length}
          </div>

          {filtered.length === 0 ? (
            <p>No matches found</p>
          ) : (
            <ul className="search-list">
              {filtered.map((name, index) => (
                <li key={index}>
                  {this.highlightText(name, query)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }
}

export default Search;