import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard/courses" className="text-2xl font-bold text-primary">
            Course Dashboard
          </Link>
          
          {user && (
            <div className="flex items-center gap-6">
              <Link to="/dashboard/courses" className="text-sm font-medium hover:text-primary transition-colors">
                Courses
              </Link>
              <Link to="/dashboard/enrolled" className="text-sm font-medium hover:text-primary transition-colors">
                Enrolled
              </Link>
              <Link to="/dashboard/profile" className="text-sm font-medium hover:text-primary transition-colors">
                Profile
              </Link>
              
              <div className="flex items-center gap-3 ml-4 pl-4 border-l">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="text-sm font-medium">{user.name}</span>
                </div>
                <Button onClick={handleLogout} variant="outline" size="sm">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
