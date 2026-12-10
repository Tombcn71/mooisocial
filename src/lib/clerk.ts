// Zolang er geen sleutels in .env.local staan, draait de site zonder Clerk.
export const clerkIsConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);
