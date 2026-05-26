import {
  Authenticated,
  Unauthenticated,
  AuthLoading,
  useQuery,
} from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { useAuth } from "@/hooks/use-auth.ts";

function SignInScreen({ message }: { message?: string }) {
  const { signinRedirect } = useAuth();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(160deg, #0a1820 0%, #0d2433 50%, #091c1c 100%)",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative flex flex-col items-center max-w-sm w-full">
        <img
          src="https://hercules-cdn.com/file_k1jx7U6boby5m5UqSb72k6M7"
          alt="Redomicile.com"
          className="h-10 w-auto object-contain mb-10"
        />

        <div
          className="w-full rounded-2xl border border-white/10 p-8 flex flex-col items-center gap-6"
          style={{
            backgroundColor: "oklch(0.16 0.025 240 / 80%)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(23,159,165,0.2), rgba(23,159,165,0.06))",
              border: "1px solid rgba(23,159,165,0.3)",
            }}
          >
            <svg
              className="w-6 h-6 text-[#179FA5]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <div className="text-center">
            <h1 className="text-white font-bold text-xl font-serif mb-2">
              Private Preview
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              {message ??
                "This site is in private preview. Sign in with an approved account to continue."}
            </p>
          </div>

          <button
            onClick={() => void signinRedirect()}
            className="w-full text-white font-semibold py-3 rounded-xl cursor-pointer transition-opacity hover:opacity-90 text-sm"
            style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}
          >
            Sign In to Access
          </button>

          <p className="text-xs text-gray-600 text-center">
            Access is restricted. Contact the site owner to request approval.
          </p>
        </div>
      </div>
    </div>
  );
}

function DeniedScreen() {
  const { signout, user } = useAuth();
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(160deg, #0a1820 0%, #0d2433 50%, #091c1c 100%)",
      }}
    >
      <div className="relative flex flex-col items-center max-w-sm w-full">
        <img
          src="https://hercules-cdn.com/file_k1jx7U6boby5m5UqSb72k6M7"
          alt="Redomicile.com"
          className="h-10 w-auto object-contain mb-10"
        />
        <div
          className="w-full rounded-2xl border border-white/10 p-8 flex flex-col items-center gap-6"
          style={{
            backgroundColor: "oklch(0.16 0.025 240 / 80%)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: "rgba(180,60,60,0.15)",
              border: "1px solid rgba(220,80,80,0.3)",
            }}
          >
            <svg
              className="w-6 h-6 text-red-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <div className="text-center">
            <h1 className="text-white font-bold text-xl font-serif mb-2">
              Access Denied
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              <span className="text-gray-300">{user?.profile.email}</span> is
              not on the approved access list. Contact the site owner to request
              access.
            </p>
          </div>
          <button
            onClick={() => void signout()}
            className="w-full border border-white/15 text-gray-300 hover:text-white hover:border-white/30 font-medium py-3 rounded-xl cursor-pointer transition-all text-sm"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(160deg, #0a1820 0%, #0d2433 50%, #091c1c 100%)",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src="https://hercules-cdn.com/file_k1jx7U6boby5m5UqSb72k6M7"
          alt="Redomicile.com"
          className="h-9 w-auto object-contain opacity-60"
        />
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#179FA5] animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AccessCheck({ children }: { children: React.ReactNode }) {
  const result = useQuery(api.access.checkAccess, {});

  if (result === undefined) return <LoadingScreen />;
  if (!result.allowed) return <DeniedScreen />;
  return <>{children}</>;
}

export default function AuthGate({ children }: { children: React.ReactNode }) {
  // if (import.meta.env.DEV) return <>{children}</>;

  return (
    <>
      <AuthLoading>
        <LoadingScreen />
      </AuthLoading>
      <Unauthenticated>
        <SignInScreen />
      </Unauthenticated>
      <Authenticated>
        <AccessCheck>{children}</AccessCheck>
      </Authenticated>
    </>
  );
}
