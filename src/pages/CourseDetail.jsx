import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCourseById } from '@/services/api';
import { useCourses } from '@/context/CourseContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Clock, User, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enrollCourse, isEnrolled } = useCourses();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const enrolled = course ? isEnrolled(course.id) : false;

  useEffect(() => {
    loadCourse();
  }, [id]);

  // fetch course details from API
  const loadCourse = async () => {
    try {
      setLoading(true);
      const data = await fetchCourseById(id);
      setCourse(data);
    } catch (error) {
      console.error('Failed to load course:', error);
      toast.error('Failed to load course details');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = () => {
    const success = enrollCourse(course.id);
    
    if (success) {
      toast.success(`Successfully enrolled in ${course.title}!`);
    } else {
      toast.error('Already enrolled in this course');
    }
  };

  if (loading) {
    return (
      <div>
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-32 w-full mb-4" />
            <Skeleton className="h-48 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Course not found</p>
        <Button onClick={() => navigate('/dashboard/courses')} className="mt-4">
          Back to Courses
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-3xl mb-3">{course.title}</CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{course.instructor}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <Badge variant="outline">{course.level}</Badge>
              </div>
            </div>
            {enrolled && <Badge variant="default" className="text-lg px-4 py-2">Enrolled</Badge>}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">Description</h3>
            <p className="text-muted-foreground leading-relaxed">{course.description}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Syllabus
            </h3>
            <ul className="space-y-2">
              {course.syllabus.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4">
            <Button 
              onClick={handleEnroll} 
              disabled={enrolled}
              size="lg"
              className="w-full md:w-auto"
            >
              {enrolled ? 'Already Enrolled' : 'Enroll in Course'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseDetail;
