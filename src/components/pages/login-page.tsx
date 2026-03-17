import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useAuth } from '../auth-context';
import { AlertCircle, Code2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const { login, register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDemoAccounts, setShowDemoAccounts] = useState(true);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(loginEmail, loginPassword);
      onNavigate('dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!registerName || !registerEmail || !registerPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (registerPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (registerPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    try {
      await register(registerName, registerEmail, registerPassword);
      onNavigate('dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding and benefits */}
        <div className="hidden lg:block space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                <span className="text-white">CS</span>
              </div>
              <div>
                <h1 className="text-white">Code Sense</h1>
                <p className="text-white/70">Your Smart Code Learning Assistant</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Code2 className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-white mb-1">Interactive Learning</h3>
                <p className="text-white/70">Learn coding through hands-on tutorials and real-time feedback designed for beginners</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white mb-1">Track Your Progress</h3>
                <p className="text-white/70">Monitor your learning journey with detailed progress tracking and achievements</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-white mb-1">Learn at Your Pace</h3>
                <p className="text-white/70">Access beginner-friendly courses anytime, anywhere, with step-by-step guidance</p>
              </div>
            </div>

            {/* Demo Accounts Quick Info */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 mt-8">
              <h3 className="text-white mb-3">📚 Demo Accounts Available</h3>
              <div className="space-y-2 text-white/70">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                  <span><span className="text-white">Admin:</span> Full platform access</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span><span className="text-white">Beginner:</span> 2 topics completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span><span className="text-white">Intermediate:</span> 14 topics completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                  <span><span className="text-white">Advanced:</span> 22 topics completed</span>
                </div>
              </div>
              <p className="text-white/50 mt-3">
                Click on any account in the login form to auto-fill credentials →
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Auth forms */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm p-8">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Sign Up</TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <div className="space-y-6">
                <div className="space-y-2 text-center">
                  <h2 className="text-white">Welcome Back</h2>
                  <p className="text-white/70">Continue your learning journey</p>
                </div>

                {/* Demo Accounts */}
                <Collapsible open={showDemoAccounts} onOpenChange={setShowDemoAccounts}>
                  <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-4">
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-purple-400" />
                          <p className="text-white/90">Try Demo Accounts</p>
                        </div>
                        {showDemoAccounts ? (
                          <ChevronUp className="h-5 w-5 text-white/60" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-white/60" />
                        )}
                      </div>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="space-y-3 mt-3">
                    
                    <div className="space-y-2">
                      {/* Admin Account */}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail('admin@codesense.com');
                          setLoginPassword('admin123');
                        }}
                        className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-white">Admin User</p>
                              <span className="text-xs bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-0.5 rounded">
                                Admin
                              </span>
                            </div>
                            <p className="text-white/60 font-mono">admin@codesense.com</p>
                          </div>
                          <div className="text-white/40 group-hover:text-white/60 transition-colors">→</div>
                        </div>
                      </button>

                      {/* Beginner User */}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail('sarah.beginner@example.com');
                          setLoginPassword('demo123');
                        }}
                        className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-white">Sarah Mitchell</p>
                              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded border border-green-500/30">
                                Beginner
                              </span>
                            </div>
                            <p className="text-white/60 font-mono">sarah.beginner@example.com</p>
                          </div>
                          <div className="text-white/40 group-hover:text-white/60 transition-colors">→</div>
                        </div>
                      </button>

                      {/* Intermediate User */}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail('john.learner@example.com');
                          setLoginPassword('demo123');
                        }}
                        className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-white">John Anderson</p>
                              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">
                                Intermediate
                              </span>
                            </div>
                            <p className="text-white/60 font-mono">john.learner@example.com</p>
                          </div>
                          <div className="text-white/40 group-hover:text-white/60 transition-colors">→</div>
                        </div>
                      </button>

                      {/* Advanced User */}
                      <button
                        type="button"
                        onClick={() => {
                          setLoginEmail('emma.expert@example.com');
                          setLoginPassword('demo123');
                        }}
                        className="w-full text-left p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-white">Emma Rodriguez</p>
                              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                                Advanced
                              </span>
                            </div>
                            <p className="text-white/60 font-mono">emma.expert@example.com</p>
                          </div>
                          <div className="text-white/40 group-hover:text-white/60 transition-colors">→</div>
                        </div>
                      </button>
                    </div>

                      <p className="text-white/50 mt-3">
                        All demo accounts use password: <code className="text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded font-mono">demo123</code>
                      </p>
                    </CollapsibleContent>
                  </div>
                </Collapsible>

                {error && (
                  <Alert className="bg-red-500/10 border-red-500/20">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <AlertDescription className="text-red-300">{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-white">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-white">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Logging in...' : 'Login'}
                  </Button>
                </form>

                <div className="text-center">
                  <button
                    onClick={() => onNavigate('home')}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Continue as guest
                  </button>
                </div>
              </div>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <div className="space-y-6">
                <div className="space-y-2 text-center">
                  <h2 className="text-white">Create Account</h2>
                  <p className="text-white/70">Start your coding journey today</p>
                </div>

                {error && (
                  <Alert className="bg-red-500/10 border-red-500/20">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <AlertDescription className="text-red-300">{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="text-white">Full Name</Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="John Doe"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-white">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-white">Password</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password" className="text-white">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Creating account...' : 'Create Account'}
                  </Button>
                </form>

                <div className="text-center space-y-2">
                  <button
                    onClick={() => onNavigate('home')}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Continue as guest
                  </button>
                  <p className="text-white/50">
                    or try a <button onClick={() => setShowDemoAccounts(true)} className="text-purple-400 hover:text-purple-300 underline">demo account</button> above
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
