import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";
import { Mail, Moon } from "lucide-react";
import AddDetailsCard from "./components/AddDetailsCard";
import NoAccount from "./components/NoAccount";
import MailCard from "./components/MailCard";
import { Button } from "./components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

function App() {
  const [accounts, setAccounts] = useState(() => {
    const stored = localStorage.getItem("accounts");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }, [accounts]);

  const handleDelete = (email) => {
    setAccounts((prev) => prev.filter((acc) => acc.email !== email));
    toast.error("Account removed successfully");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-center" richColors />
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <header className="flex justify-between">
          <div className="flex flex-col gap-2.5">
            <div className="flex text-center gap-2">
              <Mail size={25} className="text-blue-500" />
              <h1 className="font-semibold text-xl text-gray-800">
                Gmail Account Tracker
              </h1>
            </div>
            <p className="text-sm text-gray-700">
              Track your Antigravity Gmail accounts with 7-day refresh periods
            </p>
          </div>
          {/* <Button variant="outline">
            <Moon />
          </Button> */}
        </header>
        <AddDetailsCard setAccounts={setAccounts} accounts={accounts}/>
        {accounts.length === 0 ? (
          <NoAccount />
        ) : (
          accounts.map((account) => (
            <MailCard
              key={account.email}
              account={account}
              onDelete={handleDelete}
            />
          ))
        )}

        <footer className="text-sm text-gray-600 text-center">
          Total accounts: {accounts.length} | Refreshing soon: 0
        </footer>
      </div>
    </div>
  );
}

export default App;
