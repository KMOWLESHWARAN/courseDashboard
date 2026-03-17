import { useState, useMemo } from 'react';
import { useCourses } from '@/context/CourseContext';
import CourseCard from '@/components/CourseCard';
import SearchBar from '@/components/SearchBar';
import { Skeleton } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/card';

const Courses = () => {
  const { courses, loading } = useCourses();
  const [searchQuery, setSearchQuery] = useState('');
  const [instructorFilter, setInstructorFilter] = useState('all');

  // get unique instructors from courses
  const instructors = useMemo(() => {
    const uniqueInstructors = [...new Set(courses.map(c => c.instructor))];
    return uniqueInstructors;
  }, [courses]);

  // filter courses based on search and instructor
  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // check if course matches search query
      const matchesSearch = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      
      // check if course matches instructor filter
      const matchesInstructor = 
        instructorFilter === 'all' || course.instructor === instructorFilter;

      return matchesSearch && matchesInstructor;
    });
  }, [courses, searchQuery, instructorFilter]);

  if (loading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Available Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-6 w-3/4 mb-4" />
              <Skeleton className="h-4 w-1/2 mb-4" />
              <Skeleton className="h-20 w-full mb-4" />
              <div className="flex gap-2">
                <Skeleton className="h-10 flex-1" />
                <Skeleton className="h-10 flex-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Available Courses</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by title or instructor..."
          />
        </div>
        <div className="md:w-64">
          <select
            value={instructorFilter}
            onChange={(e) => setInstructorFilter(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Instructors</option>
            {instructors.map(instructor => (
              <option key={instructor} value={instructor}>
                {instructor}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No courses found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;
