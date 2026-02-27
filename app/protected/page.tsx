import { redirect } from "next/navigation";
import { auth } from "../auth";

export default async function ProtectedPage() {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }
  return <div>Welcome, {session.user?.name}</div>;
}
