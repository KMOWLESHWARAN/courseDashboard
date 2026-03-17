import { useAuth } from '@/context/AuthContext';
import { useCourses } from '@/context/CourseContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, BookOpen, Award } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const { enrolledCourses } = useCourses();

  // calculate statistics
  const stats = [
    {
      icon: BookOpen,
      label: 'Enrolled Courses',
      value: enrolledCourses.length,
      color: 'text-blue-600'
    },
    {
      icon: Award,
      label: 'Beginner Courses',
      value: enrolledCourses.filter(course => course.level === 'Beginner').length,
      color: 'text-green-600'
    },
    {
      icon: Award,
      label: 'Intermediate Courses',
      value: enrolledCourses.filter(course => course.level === 'Intermediate').length,
      color: 'text-yellow-600'
    },
    {
      icon: Award,
      label: 'Advanced Courses',
      value: enrolledCourses.filter(course => course.level === 'Advanced').length,
      color: 'text-red-600'
    }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl">{user?.name}</div>
                <div className="text-sm text-muted-foreground font-normal">Student</div>
              </div>
            </CardTitle>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {enrolledCourses.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Enrolled Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{course.title}</p>
                      <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    </div>
                    <Badge variant="outline">{course.level}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Profile;
