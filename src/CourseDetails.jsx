import { useParams } from "react-router-dom";
import CourseDetailsClass from "./CourseDetailsClass.jsx";

function CourseDetails(props) {
  const params = useParams();
  return <CourseDetailsClass {...props} params={params} />;
}

export default CourseDetails;