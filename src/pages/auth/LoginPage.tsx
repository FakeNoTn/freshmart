import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from '../../components/ui/Card';
import { ShieldCheck, ShoppingBag, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Add tiny simulated delay for premium feel
    setTimeout(() => {
      const success = login(username, password);
      setLoading(false);
      
      if (success) {
        toast.success('Signed in successfully as Owner');
        navigate('/dashboard/overview');
      } else {
        toast.error('Invalid owner credentials. Please try again.');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-dashboard-background flex flex-col justify-center items-center px-4 select-none">
      
      {/* Back to main website button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 inline-flex items-center space-x-1.5 text-sm text-dashboard-textSecondary hover:text-dashboard-accent transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Store</span>
      </Link>

      <div className="w-full max-w-md">
        
        {/* Brand/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-dashboard-accent/10 p-3 rounded-full border border-dashboard-accent/20 text-dashboard-accent mb-4">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-dashboard-textPrimary font-sans">
            Fresh<span className="text-dashboard-accent">Mart</span> Portal
          </h2>
          <p className="text-sm text-dashboard-textSecondary mt-2">
            Secure sign in for store owners and managers
          </p>
        </div>

        {/* Card */}
        <Card isDashboard className="shadow-2xl">
          <CardHeader className="border-dashboard-border flex items-center space-x-2">
            <ShieldCheck className="h-5 w-5 text-dashboard-accent" />
            <span className="font-bold text-dashboard-textPrimary">Authentication Required</span>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4 pt-6">
              <Input
                isDashboard
                label="Username"
                type="text"
                placeholder="e.g. freshmart_owner"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <Input
                isDashboard
                label="Password"
                type="password"
                placeholder="Enter owner password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </CardContent>

            <CardFooter className="border-dashboard-border bg-dashboard-surface/50 flex flex-col space-y-4">
              <Button
                type="submit"
                loading={loading}
                className="w-full bg-dashboard-accent hover:bg-emerald-600 text-slate-950 font-bold focus:ring-dashboard-accent"
              >
                Sign In to Dashboard
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Info footer */}
        <p className="text-center text-[11px] text-dashboard-textMuted mt-8">
          FreshMart Business Intelligence Systems · Austin, Texas
        </p>

      </div>
    </div>
  );
};
export default LoginPage;
