import { Button } from "./ui/button";
import { useAuth } from "./auth-context";
import { EnhancedAvatar } from "./enhanced-avatar";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { User, LogOut, LayoutDashboard, Settings } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="relative z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="h-8 w-8 rounded bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold">CS</span>
              </div>
              <span className="text-white font-semibold">Code Sense</span>
            </button>
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => onNavigate('home')}
                className={`transition-colors ${currentPage === 'home' ? 'text-white' : 'text-white/80 hover:text-white'}`}
              >
                Home
              </button>
              {isAuthenticated && (
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className={`transition-colors ${currentPage === 'dashboard' ? 'text-white' : 'text-white/80 hover:text-white'}`}
                >
                  Dashboard
                </button>
              )}
              <button 
                onClick={() => onNavigate('tryit')}
                className={`transition-colors ${currentPage === 'tryit' ? 'text-white' : 'text-white/80 hover:text-white'}`}
              >
                Try It
              </button>
              <button 
                onClick={() => onNavigate('tutorials')}
                className={`transition-colors ${currentPage === 'tutorials' ? 'text-white' : 'text-white/80 hover:text-white'}`}
              >
                Tutorial
              </button>
              <button 
                onClick={() => onNavigate('help')}
                className={`transition-colors ${currentPage === 'help' ? 'text-white' : 'text-white/80 hover:text-white'}`}
              >
                Help
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <EnhancedAvatar 
                      src={user.avatar}
                      name={user.name}
                      size="sm"
                      showRing={true}
                      status="online"
                    />
                    <span className="text-white hidden sm:inline">{user.name.split(' ')[0]}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-56 bg-slate-900 border-white/10"
                >
                  <DropdownMenuLabel className="text-white">
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-center gap-2">
                        <p>{user.name}</p>
                        {user.isAdmin && (
                          <span className="text-xs bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-0.5 rounded">
                            Admin
                          </span>
                        )}
                      </div>
                      <p className="text-white/60 font-normal">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem 
                    onClick={() => onNavigate('dashboard')}
                    className="text-white hover:bg-white/10 cursor-pointer"
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem 
                    onClick={handleLogout}
                    className="text-red-400 hover:bg-white/10 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                onClick={() => onNavigate('login')}
              >
                Login / Sign Up
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}