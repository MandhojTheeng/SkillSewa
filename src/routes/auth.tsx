import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { getCurrentProfile, loginUser, registerUser } from "@/lib/auth";
import { supabase } from "@/integration/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — SkillSewa" },
      {
        name: "description",
        content: "Sign in or create your SkillSewa account.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    // Keep auth page accessible for testing login/register.
    // Later, we can add redirect again after logout/profile system is complete.
  }, []);

  const handleAuth = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        await registerUser({
          fullName,
          email,
          password,
        });

        toast.success("Account created successfully. You can now sign in.");

        setMode("signin");
        setFullName("");
        setPassword("");
        return;
      }

      await loginUser({
        email,
        password,
      });

      const profile = await getCurrentProfile();

      toast.success("Signed in successfully.");

      if (profile?.role === "super_admin") {
        navigate({ to: "/admin" });
        return;
      }

      navigate({ to: "/" });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Authentication failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth`,
        },
      });

      if (error) {
        throw error;
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Google sign in failed"
      );
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7ff] text-[#17151f]">
      <div className="grid min-h-screen lg:grid-cols-[0.52fr_0.48fr]">
        <div className="hidden bg-[#27187E] px-10 py-12 text-[#f7f7ff] lg:flex lg:flex-col lg:justify-between xl:px-16">
          <Link to="/" className="inline-flex w-fit rounded-2xl bg-white p-3">
            <img
              src={logo}
              alt="SkillSewa logo"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
              SkillSewa account
            </p>

            <h1 className="max-w-2xl text-[clamp(3rem,6vw,5.8rem)] font-black leading-[0.9] tracking-[-0.07em]">
              Manage your digital support in one place.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/65">
              Sign in to access SkillSewa services, shop support, and account
              features.
            </p>
          </div>

          <p className="text-sm text-white/45">
            © 2026 SkillSewa. All rights reserved.
          </p>
        </div>

        <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-6 lg:px-10">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="mb-8 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[#27187E]/70 transition hover:text-[#27187E] lg:hidden"
            >
              ← Back to site
            </Link>

            <div className="mb-8 flex justify-center lg:hidden">
              <Link
                to="/"
                className="inline-flex rounded-2xl bg-white p-3 shadow-[0_16px_45px_rgba(39,24,126,0.08)]"
              >
                <img
                  src={logo}
                  alt="SkillSewa logo"
                  className="h-16 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="rounded-[32px] border border-[#27187E]/10 bg-white p-6 shadow-[0_24px_90px_rgba(39,24,126,0.1)] sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/65">
                  {mode === "signin" ? "Welcome back" : "Create account"}
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-[#17151f]">
                  {mode === "signin"
                    ? "Sign in to SkillSewa"
                    : "Join SkillSewa"}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#625d6f]">
                  {mode === "signin"
                    ? "Use your email or Google account to continue."
                    : "Create your account using email or Google."}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleGoogleLogin}
                disabled={googleLoading || loading}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl border border-[#27187E]/12 bg-white py-6 text-sm font-semibold text-[#17151f] transition hover:border-[#27187E]/25 hover:bg-[#f7f7ff] hover:text-[#17151f] focus:text-[#17151f]"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-[#f7f7ff] text-sm font-black text-[#27187E]">
                  G
                </span>
                <span className="text-[#17151f]">
                  {googleLoading ? "Connecting..." : "Continue with Google"}
                </span>
              </Button>

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#27187E]/10" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#625d6f]">
                  or
                </span>
                <div className="h-px flex-1 bg-[#27187E]/10" />
              </div>

              <form onSubmit={handleAuth} className="space-y-4">
                {mode === "signup" && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full name</Label>
                    <Input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Enter your full name"
                      className="h-12 rounded-2xl border-[#27187E]/10 bg-[#f7f7ff]"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    className="h-12 rounded-2xl border-[#27187E]/10 bg-[#f7f7ff]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    minLength={6}
                    className="h-12 rounded-2xl border-[#27187E]/10 bg-[#f7f7ff]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-2xl bg-[#27187E] text-sm font-semibold text-white hover:bg-[#1f1169] hover:text-white"
                  disabled={loading || googleLoading}
                >
                  <Mail className="mr-2 size-4" />
                  {loading
                    ? "Please wait..."
                    : mode === "signin"
                      ? "Sign in with email"
                      : "Create account"}
                </Button>
              </form>

              <button
                type="button"
                onClick={() => {
                  setMode(mode === "signin" ? "signup" : "signin");
                  setFullName("");
                  setPassword("");
                }}
                className="mt-6 w-full text-center text-sm font-medium text-[#625d6f] transition hover:text-[#27187E]"
              >
                {mode === "signin"
                  ? "Don't have an account? Create account"
                  : "Already have an account? Sign in"}
              </button>
            </div>

            <Link
              to="/"
              className="mt-6 hidden text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#27187E]/70 transition hover:text-[#27187E] lg:block"
            >
              ← Back to site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}