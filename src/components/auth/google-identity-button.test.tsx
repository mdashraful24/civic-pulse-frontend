import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GoogleIdentityButton } from "@/components/auth/google-identity-button";

const mocks = vi.hoisted(() => ({
  success: vi.fn(),
  error: vi.fn(),
  login: vi.fn(),
  options: vi.fn(),
}));

vi.mock("@react-oauth/google", () => ({
  useGoogleLogin: (options: {
    onSuccess: (response: { access_token: string }) => void;
    onError: () => void;
    onNonOAuthError: (error: { type: string }) => void;
    scope: string;
  }) => {
    mocks.options(options);
    return mocks.login;
  },
}));

const getLoginOptions = () =>
  mocks.options.mock.calls.at(-1)?.[0] as {
    onSuccess: (response: { access_token: string }) => void;
    onError: () => void;
    onNonOAuthError: (error: { type: string }) => void;
    scope: string;
  };

describe("GoogleIdentityButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.success.mockResolvedValue(undefined);
  });

  it("renders a custom popup sign-in button", () => {
    render(
      <GoogleIdentityButton onSuccess={mocks.success} onError={mocks.error} />,
    );

    expect(
      screen.getByRole("button", { name: "Continue with Google" }),
    ).toBeVisible();
    expect(getLoginOptions().scope).toBe("openid email profile");
  });

  it("opens the popup and sends its access token to the success handler", async () => {
    render(
      <GoogleIdentityButton onSuccess={mocks.success} onError={mocks.error} />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Continue with Google" }),
    );
    expect(mocks.login).toHaveBeenCalled();
    getLoginOptions().onSuccess({ access_token: "popup-access-token" });

    await waitFor(() =>
      expect(mocks.success).toHaveBeenCalledWith("popup-access-token"),
    );
  });

  it("reports Google popup failures", () => {
    render(
      <GoogleIdentityButton onSuccess={mocks.success} onError={mocks.error} />,
    );

    getLoginOptions().onError();

    expect(mocks.error).toHaveBeenCalled();
  });

  it("explains popup configuration failures", () => {
    render(
      <GoogleIdentityButton onSuccess={mocks.success} onError={mocks.error} />,
    );

    getLoginOptions().onNonOAuthError({ type: "popup_failed_to_open" });

    expect(mocks.error).toHaveBeenCalledWith(
      expect.stringContaining("authorized JavaScript origin"),
    );
  });
});
