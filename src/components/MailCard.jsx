import React from "react";
import { Card } from "./ui/card";
import { Copy, Mail, RefreshCcw, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

function MailCard() {
  return (
    
      <Card className="shadow-lg">
          <div className="flex justify-between px-3">
            
        {/* left side */}
        <div className="flex gap-2 align-center">
          <Mail size={17} className="text-gray-500"/>

          <div className="flex flex-col gap-1">
            <p className="font-medium">dad@gmail.com</p>
            <p className="text-gray-600 text-xs">Refresh due: 4/23/2026 at 12:20PM</p>
          </div>
        </div>
        {/* right side */}
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="px-3 py-1 h-7 rounded-md">21 days left</Badge>
          <Button size="icon" variant="outline">
            <Copy />
          </Button>
          <Button size="icon" variant="outline">
            <RefreshCcw />
          </Button>
          <Button size="icon" variant="outline" className="hover:bg-red-100 group">
            <Trash2 className="transition-transform duration-200 group-hover:[animation:shake_0.3s_ease-in-out] group-hover:text-red-600"/>
          </Button>
        </div>
        </div>
      </Card>
    
  );
}

export default MailCard;
