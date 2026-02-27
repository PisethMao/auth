"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div>
      <h1>Login Page</h1>
      <button
        type="button"
        className="cursor-pointer"
        onClick={() => signIn("github")}
      >
        Login With Gitub
      </button>
      <br />
      <button
        type="button"
        className="cursor-pointer"
        onClick={() =>
          signIn("credentials", {
            username: "admin",
            password: "password",
            redirectTo: "/",
          })
        }
      >
        Login With Credentials
      </button>
    </div>
  );
}
