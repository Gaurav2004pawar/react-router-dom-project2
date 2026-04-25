import React, { Component } from "react";
import { Link } from "react-router-dom";

class CourseCard extends Component {
  render() {
    const { id, name, duration } = this.props.course || {};

    return (
      <div className="border rounded-xl shadow-md p-5 m-4 bg-white hover:shadow-lg transition duration-300">
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {name}
        </h3>

        <p className="text-gray-600 mb-4">
          Duration: <span className="font-medium">{duration}</span>
        </p>

        <Link to={`/course/${id}`}>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
            View Details
          </button>
        </Link>

      </div>
    );
  }
}

export default CourseCard;