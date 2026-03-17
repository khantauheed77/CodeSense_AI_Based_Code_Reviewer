import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { User } from 'lucide-react';

interface EnhancedAvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showRing?: boolean;
  status?: 'online' | 'offline' | 'away';
}

export function EnhancedAvatar({ 
  src, 
  name = 'User', 
  size = 'md',
  showRing = false,
  status
}: EnhancedAvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-16 w-16',
    xl: 'h-24 w-24'
  };

  const ringClasses = showRing ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-slate-900' : '';
  
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    away: 'bg-yellow-500'
  };

  return (
    <div className="relative inline-block">
      <Avatar className={`${sizeClasses[size]} ${ringClasses}`}>
        <AvatarImage src={src} alt={name} />
        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white">
          {src ? getInitials(name) : <User className="h-1/2 w-1/2" />}
        </AvatarFallback>
      </Avatar>
      
      {status && (
        <span 
          className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-slate-900 ${statusColors[status]}`}
        />
      )}
    </div>
  );
}
