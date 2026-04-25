import React, { Component } from "react";

class CourseDetailsClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      enrolled: false
    };
  }

  handleEnroll = () => {
    this.setState({ enrolled: true });
  };

  render() {
    const { id } = this.props.params;

    const course = this.props.courses.find(
      (c) => c.id === parseInt(id)
    );

    if (!course) {
      return (
        <h2 className="text-center text-red-500 text-xl mt-10">
          Course Not Found
        </h2>
      );
    }

    return (
      <div className="flex justify-center items-center mt-10">
        <div className="bg-white shadow-lg rounded-xl p-6 w-96 border">

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {course.name}
          </h2>

          <p className="text-gray-600 mb-2">
            <span className="font-semibold">Duration:</span> {course.duration}
          </p>

          <p className="text-gray-600 mb-4">
            <span className="font-semibold">Price:</span> ₹{course.price}
          </p>

          {/* Enroll Button */}
          <button
            onClick={this.handleEnroll}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Enroll Now
          </button>

          {/* Confirmation Message */}
          {this.state.enrolled && (
            <p className="text-green-600 mt-4 text-center font-semibold">
             Enrollment Successful!
            </p>
          )}

        </div>
      </div>
    );
  }
}

export default CourseDetailsClass;