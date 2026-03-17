import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000';

// create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// get all courses
export const fetchCourses = async () => {
  try {
    const response = await api.get('/courses');
    return response.data;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

// get single course by id
export const fetchCourseById = async (id) => {
  try {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

export default api;
