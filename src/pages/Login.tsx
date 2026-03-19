import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Logged in!");
      navigate("/admin/upload");
    }
  };

  return (
    <main className="bg-background min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-card border border-border p-8">
        <h1 className="font-display text-foreground text-4xl mb-8 text-center">ADMIN LOGIN</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-muted border border-border p-4 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-muted border border-border p-4 text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-primary-foreground font-display text-xl py-4 px-8 tracking-wider hover:tracking-[0.2em] transition-all duration-500 glow-accent disabled:opacity-50"
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>
        <button
          onClick={() => navigate("/")}
          className="mt-6 text-muted-foreground font-body text-sm hover:text-foreground transition-colors w-full text-center"
        >
          ← Back to portfolio
        </button>
      </div>
    </main>
  );
};

export default Login;
