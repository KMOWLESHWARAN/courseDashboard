import { createContext, useContext, useState, useEffect } from 'react';
import { fetchCourses } from '@/services/api';

const CourseContext = createContext();

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within CourseProvider');
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [allCourses, setAllCourses] = useState([]);
  const [myEnrolledCourses, setMyEnrolledCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getCourseList();
  }, []);

  const getCourseList = async () => {
    try {
      setIsLoading(true);
      const courseData = await fetchCourses();
      setAllCourses(courseData);
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const enrollInCourse = (courseId) => {
    const selectedCourse = allCourses.find(course => course.id === courseId);
    
    if (selectedCourse && !myEnrolledCourses.find(course => course.id === courseId)) {
      setMyEnrolledCourses([...myEnrolledCourses, selectedCourse]);
      return true;
    }
    
    return false;
  };

  const checkEnrollment = (courseId) => {
    return myEnrolledCourses.some(course => course.id === courseId);
  };

  const contextValue = {
    courses: allCourses,
    enrolledCourses: myEnrolledCourses,
    enrollCourse: enrollInCourse,
    isEnrolled: checkEnrollment,
    loading: isLoading
  };

  return (
    <CourseContext.Provider value={contextValue}>
      {children}
    </CourseContext.Provider>
  );
};
