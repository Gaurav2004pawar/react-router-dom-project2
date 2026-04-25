import React, { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  render() {
    return (
      <nav style={{ background: "blue", padding: "10px" }}>
        <Link to="/" style={{ color: "white", marginRight: "10px" }}>
          Home
        </Link>
      </nav>
    );
  }
}

export default Navbar;