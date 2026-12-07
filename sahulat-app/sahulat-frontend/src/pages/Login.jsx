import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext.jsx";
import { errorMessage } from "../api/client.js";
import { homeFor } from "../utils/roles.js";
import Icon from "../components/Icon.jsx";
import { input, btn, errorText, label } from "../utils/ui.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState("");

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await login(values.email, values.password);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden bg-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="relative font-display text-2xl font-extrabold">Sahulat</Link>
        <div className="relative animate-rise">
          <h2 className="text-5xl font-extrabold leading-tight">Your services, all in one place.</h2>
          <ul className="mt-8 space-y-4 text-white/90">
            <li className="flex items-center gap-3"><Icon name="clock" /> Live status at every step</li>
            <li className="flex items-center gap-3"><Icon name="wallet" /> One-tap payment from your wallet</li>
            <li className="flex items-center gap-3"><Icon name="shieldCheck" /> Verified providers</li>
          </ul>
        </div>
        <p className="relative text-sm text-white/70">Everyday services, made simple.</p>
      </aside>

      <div className="flex items-center justify-center p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="animate-rise card w-full max-w-sm space-y-5 p-8 border-ink shadow-[6px_6px_0_#0D1B2A]">
          <div>
            <h1 className="text-3xl font-bold">Welcome back</h1>
            <p className="mt-1 text-slate-600">Log in to your account.</p>
          </div>
          {error && <p className={errorText}>{error}</p>}
          <div>
            <label className={label}>Email</label>
            <input className={input} type="email" placeholder="you@example.com" {...register("email", { required: true })} />
          </div>
          <div>
            <label className={label}>Password</label>
            <input className={input} type="password" placeholder="Password" {...register("password", { required: true })} />
          </div>
          <button className={`${btn} w-full py-3`} disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
          <p className="text-center text-sm text-slate-600">
            New here? <Link to="/register" className="font-semibold text-brand hover:underline">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
