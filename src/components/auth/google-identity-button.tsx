"use client";

import { useGoogleLogin } from "@react-oauth/google";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";

type GoogleIdentityButtonProps = {
  disabled?: boolean;
  onSuccess: (accessToken: string) => Promise<void> | void;
  onError: (message?: string) => void;
};

export function GoogleIdentityButton({
  disabled = false,
  onSuccess,
  onError,
}: GoogleIdentityButtonProps) {
  const [busy, setBusy] = useState(false);

  const login = useGoogleLogin({
    scope: "openid email profile",
    onSuccess: async ({ access_token: accessToken }) => {
      setBusy(true);
      try {
        await onSuccess(accessToken);
      } finally {
        setBusy(false);
      }
    },
    onError: () => {
      setBusy(false);
      onError();
    },
    onNonOAuthError: ({ type }) => {
      setBusy(false);
      if (type !== "popup_closed") {
        onError(
          "Google sign-in could not open. Allow pop-ups for this site and check its authorized JavaScript origin.",
        );
      }
    },
  });

  return (
    <button
      type="button"
      disabled={disabled || busy}
      aria-busy={busy}
      onClick={() => {
        setBusy(true);
        login();
      }}
      className={buttonStyles({
        variant: "outline",
        size: "md",
        className: "mt-3 w-full cursor-pointer",
      })}
    >
      {busy ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Connecting…
        </>
      ) : (
        <>
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#4285F4"
              d="M47.5 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h13.22a11.3 11.3 0 0 1-4.9 7.41v6.05h7.94c4.65-4.28 7.24-10.59 7.24-17.93Z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.91-5.77l-7.94-6.05c-2.13 1.43-4.85 2.27-7.97 2.27-6.12 0-11.31-4.13-13.17-9.69H2.64v6.23A24 24 0 0 0 24 48Z"
            />
            <path
              fill="#FBBC05"
              d="M10.83 28.76a14.4 14.4 0 0 1 0-9.52v-6.23H2.64a24 24 0 0 0 0 21.98l8.19-6.23Z"
            />
            <path
              fill="#EA4335"
              d="M24 9.55c3.53 0 6.7 1.22 9.2 3.6l6.9-6.9C35.92 2.38 30.48 0 24 0A24 24 0 0 0 2.64 13.01l8.19 6.23C12.69 13.68 17.88 9.55 24 9.55Z"
            />
          </svg>
          Continue with Google
        </>
      )}
    </button>
  );
}
