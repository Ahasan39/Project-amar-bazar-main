import { Link } from "@tanstack/react-router";
import { Lock, LogIn, UserPlus } from "lucide-react";

interface AccountAuthGateProps {
  title: string;
  description: string;
}

export function AccountAuthGate({ title, description }: AccountAuthGateProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-8 text-center">
      <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
        <Lock size={22} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-bold text-foreground">{title}</h2>
      <p className="mt-1.5 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
        <Link
          to="/account/login"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <LogIn size={15} aria-hidden="true" />
          Sign In
        </Link>
        <Link
          to="/account/register"
          className="inline-flex items-center gap-1.5 rounded-md border border-border text-foreground px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
        >
          <UserPlus size={15} aria-hidden="true" />
          Create Account
        </Link>
      </div>
    </div>
  );
}
