import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, EnvelopeSimple } from "@phosphor-icons/react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role) {
      navigate("/admin", { replace: true });
    }
  }, [user, navigate]);

  if (user && user.role) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    if (result.success) {
      navigate("/admin", { replace: true });
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex items-center justify-center px-4" data-testid="admin-login-page">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#254030] flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>SRT</span>
          </div>
          <h1 className="text-2xl font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Admin Portal
          </h1>
          <p className="text-sm text-[#5C6B61] mt-1">Sign in to manage your school</p>
        </div>

        <Card className="border-[#DCD7CE] shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
              <Lock size={20} weight="duotone" className="inline mr-2 text-[#254030]" />
              Sign In
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="login-form">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" data-testid="login-error">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Email</label>
                <div className="relative">
                  <EnvelopeSimple size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5C6B61]" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 pl-10"
                    placeholder="admin@srtvidyamandir.com"
                    data-testid="login-email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5C6B61]" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-12 pl-10"
                    placeholder="Enter your password"
                    data-testid="login-password"
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-[#254030] hover:bg-[#1D2A24] text-white py-3 h-auto text-base"
                data-testid="login-submit-btn"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
