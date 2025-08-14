import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Stethoscope, Eye, EyeOff, Phone, Mail, User, IdCard } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth-enhanced';
import { useToast } from '@/hooks/use-toast';

export default function Auth() {
  const navigate = useNavigate();
  const { signIn, signUp, signInWithPhone, signUpWithPhone, user, profile } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  
  // Form states
  const [signInData, setSignInData] = useState({ emailOrPhone: '', password: '' });
  const [signUpData, setSignUpData] = useState({ 
    email: '', 
    phone: '', 
    password: '', 
    fullName: '', 
    confirmPassword: '',
    method: 'email' as 'email' | 'phone'
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    return /^[\+]?[1-9][\d]{9,15}$/.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!signInData.emailOrPhone || !signInData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      let result;
      const isPhoneLogin = validatePhone(signInData.emailOrPhone);
      const isEmailLogin = validateEmail(signInData.emailOrPhone);

      if (!isPhoneLogin && !isEmailLogin) {
        setError('Please enter a valid email or phone number');
        setLoading(false);
        return;
      }

      if (isPhoneLogin) {
        result = await signInWithPhone(signInData.emailOrPhone, signInData.password);
      } else {
        result = await signIn(signInData.emailOrPhone, signInData.password);
      }
      
      if (result.error) {
        setError(result.error.message);
        toast({
          title: 'Sign In Failed',
          description: result.error.message,
          variant: 'destructive'
        });
      } else {
        toast({
          title: 'Welcome back!',
          description: 'You have been signed in successfully.'
        });
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }
    
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!signUpData.fullName || !signUpData.password || !signUpData.confirmPassword) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (signUpData.method === 'email' && !signUpData.email) {
      setError('Please enter your email address');
      setLoading(false);
      return;
    }

    if (signUpData.method === 'phone' && !signUpData.phone) {
      setError('Please enter your phone number');
      setLoading(false);
      return;
    }

    if (signUpData.password !== signUpData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (signUpData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (signUpData.method === 'email' && !validateEmail(signUpData.email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    if (signUpData.method === 'phone' && !validatePhone(signUpData.phone)) {
      setError('Please enter a valid phone number');
      setLoading(false);
      return;
    }

    try {
      let result;
      
      if (signUpData.method === 'phone') {
        result = await signUpWithPhone(signUpData.phone, signUpData.password, signUpData.fullName);
      } else {
        result = await signUp(signUpData.email, signUpData.password, signUpData.fullName, signUpData.phone);
      }

      if (result.error) {
        setError(result.error.message);
        toast({
          title: 'Sign Up Failed',
          description: result.error.message,
          variant: 'destructive'
        });
      } else {
        toast({
          title: 'Account Created!',
          description: 'Your account has been created successfully. Please check your email for verification.',
        });
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/10 to-accent/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="w-8 h-8 text-primary mr-2" />
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Swasthya Connect Care
            </h1>
          </div>
          <p className="text-muted-foreground">Your comprehensive healthcare management platform</p>
        </div>

        <Card className="shadow-lg border-0 bg-gradient-card">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Welcome Back
                </CardTitle>
                <CardDescription>
                  Sign in to access your healthcare dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="emailOrPhone">Email or Phone Number</Label>
                    <div className="relative">
                      <Input
                        id="emailOrPhone"
                        type="text"
                        placeholder="Enter email or phone number"
                        value={signInData.emailOrPhone}
                        onChange={(e) => setSignInData({ ...signInData, emailOrPhone: e.target.value })}
                        className="pl-10"
                      />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        {validatePhone(signInData.emailOrPhone) ? (
                          <Phone className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Mail className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={signInData.password}
                        onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90" disabled={loading}>
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </form>
              </CardContent>
            </TabsContent>

            <TabsContent value="signup">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IdCard className="w-5 h-5" />
                  Create Account
                </CardTitle>
                <CardDescription>
                  Join our healthcare platform today
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={signUpData.fullName}
                      onChange={(e) => setSignUpData({ ...signUpData, fullName: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Registration Method</Label>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant={signUpData.method === 'email' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSignUpData({ ...signUpData, method: 'email' })}
                        className="flex-1"
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                      <Button
                        type="button"
                        variant={signUpData.method === 'phone' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSignUpData({ ...signUpData, method: 'phone' })}
                        className="flex-1"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Phone
                      </Button>
                    </div>
                  </div>

                  {signUpData.method === 'email' ? (
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={signUpData.email}
                        onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={signUpData.phone}
                        onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="signupPassword">Password</Label>
                    <div className="relative">
                      <Input
                        id="signupPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a password (min 6 characters)"
                        value={signUpData.password}
                        onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={signUpData.confirmPassword}
                      onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
                    />
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>

                  <div className="text-center">
                    <Badge variant="secondary" className="text-xs">
                      You'll receive a unique 5-digit Patient ID upon registration
                    </Badge>
                  </div>
                </form>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
