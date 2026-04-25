import React, { Component } from "react";
import CourseCard from "./CourseCard";

class CourseList extends Component {
  render() {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
           Course List
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {this.props.courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    );
  }
}

export default CourseList;