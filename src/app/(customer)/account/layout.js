import AccountGuard from "@/features/account/components/AccountGuard";
import AccountShell from "@/features/account/components/AccountShell";

export default function AccountLayout({ children }) {
  return <AccountGuard><AccountShell>{children}</AccountShell></AccountGuard>;
}
