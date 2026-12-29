import { UserProvider } from "@/lib/user-context";

// Firebase auth lives here so the public landing page does not download it.
export default function AppLayout({ children }) {
  return <UserProvider>{children}</UserProvider>;
}
