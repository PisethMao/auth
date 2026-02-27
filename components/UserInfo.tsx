"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function UserInfo() {
  const { data: session, status } = useSession();
  if (status === "loading") {
    return <p>Loading...</p>;
  }
  if (!session) {
    return (
      <button type="button" className="cursor-pointer" onClick={() => signIn()}>
        Sign in
      </button>
    );
  }
  return (
    <div>
      <p>Welcome {session.user?.name}</p>
      <button
        className="cursor-pointer"
        type="button"
        onClick={() => signOut()}
      >
        Sign out
      </button>
    </div>
  );
}
