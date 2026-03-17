import { createContext, useContext, useState, useEffect } from 'react';
import { fetchCourses } from '@/services/api';

const CourseContext = createContext();

// custom hook for using course context
export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within CourseProvider');
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  // load all courses from API
  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await fetchCourses();
      setCourses(data);
    } catch (error) {
      console.error('Failed to load courses:', error);
    } finally {
      setLoading(false);
    }
  };

  // enroll user in a course
  const enrollCourse = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    
    // check if course exists and user is not already enrolled
    if (course && !enrolledCourses.find(c => c.id === courseId)) {
      setEnrolledCourses([...enrolledCourses, course]);
      return true;
    }
    
    return false;
  };

  // check if user is enrolled in a course
  const isEnrolled = (courseId) => {
    return enrolledCourses.some(c => c.id === courseId);
  };

  const value = {
    courses,
    enrolledCourses,
    enrollCourse,
    isEnrolled,
    loading
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};
