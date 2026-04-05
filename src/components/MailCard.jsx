import React, { useState } from "react";
import { Card } from "./ui/card";
import { Check, Copy, Mail, RefreshCcw, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

function MailCard({ account, onDelete }) {
    const [copied, setCopied] = useState(false)

  const dateObj = new Date(account.refreshDate);

  const formattedDate = dateObj.toLocaleDateString();
  const formattedTime = dateObj.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const now = new Date();
  const refresh = new Date(account.refreshDate);

  const diffInMs = refresh - now;
  const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

  let text = "";

  if (diffInDays < 0) {
    const diffInHours = Math.floor(Math.abs(diffInMs) / (1000 * 60 * 60));
    text = `Refresh ${diffInHours} hr${diffInHours !== 1 ? "s" : ""} ago`;
  }

  else if (diffInDays === 0) {
    text = "Due today";
  }

  else {
    text = `${diffInDays} day${diffInDays !== 1 ? "s" : ""} left`;
  }

  const handleCopy = () => {
  navigator.clipboard.writeText(account.email);
  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 1500);
};

  return (
    <Card className="shadow-lg">
      <div className="flex justify-between px-3">
        {/* left side */}
        <div className="flex gap-2 align-center">
          <Mail size={17} className="text-gray-500" />

          <div className="flex flex-col gap-1">
            <p className="font-medium">{account.email}</p>
            <p className="text-gray-600 text-xs">
              Refresh due: {formattedDate} at {formattedTime}
            </p>
          </div>
        </div>
        {/* right side */}
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="px-3 py-1 h-7 rounded-md">
            {text}
          </Badge>
          <Button size="icon" variant="outline" onClick={handleCopy}>
            {copied ? <Check /> : <Copy />}
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="hover:bg-red-100 group"
            onClick={()=>onDelete(account.email)}
          >
            <Trash2 className="transition-transform duration-200 group-hover:[animation:shake_0.3s_ease-in-out] group-hover:text-red-600" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default MailCard;
