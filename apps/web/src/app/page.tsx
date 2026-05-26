import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

/**
 * Root page — redirects authenticated users to their first workspace,
 * unauthenticated users to the sign-in page.
 */
export default async function HomePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  // TODO: fetch the user's first workspace slug from the API and redirect
  redirect("/onboarding");
}
