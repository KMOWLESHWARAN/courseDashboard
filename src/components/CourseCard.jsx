import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCourses } from '@/context/CourseContext';
import { Clock, User } from 'lucide-react';
import { toast } from 'sonner';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { enrollCourse, isEnrolled } = useCourses();
  
  const enrolled = isEnrolled(course.id);

  const handleEnroll = (e) => {
    e.stopPropagation();
    
    const success = enrollCourse(course.id);
    
    if (success) {
      toast.success(`Successfully enrolled in ${course.title}!`);
    } else {
      toast.error('Already enrolled in this course');
    }
  };

  const handleViewDetails = () => {
    navigate(`/dashboard/courses/${course.id}`);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleViewDetails}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl">{course.title}</CardTitle>
          {enrolled && <Badge variant="default">Enrolled</Badge>}
        </div>
        <CardDescription className="flex items-center gap-2 mt-2">
          <User className="h-4 w-4" />
          {course.instructor}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </div>
          <Badge variant="outline">{course.level}</Badge>
        </div>
        <p className="mt-3 text-sm line-clamp-2">{course.description}</p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button onClick={handleViewDetails} variant="outline" className="flex-1">
          View Details
        </Button>
        <Button 
          onClick={handleEnroll} 
          disabled={enrolled}
          className="flex-1"
        >
          {enrolled ? 'Enrolled' : 'Enroll'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;
