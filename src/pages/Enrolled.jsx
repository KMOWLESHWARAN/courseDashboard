import { useCourses } from '@/context/CourseContext';
import CourseCard from '@/components/CourseCard';
import { BookOpen } from 'lucide-react';

const Enrolled = () => {
  const { enrolledCourses } = useCourses();

  // show empty state if no enrolled courses
  if (enrolledCourses.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">My Enrolled Courses</h1>
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground mb-2">No enrolled courses yet</p>
          <p className="text-sm text-muted-foreground">
            Browse available courses and enroll to start learning!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Enrolled Courses</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Enrolled;
