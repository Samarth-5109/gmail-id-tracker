import React from "react";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Lightbulb, Plus } from "lucide-react";

function AddDetailsCard() {
  return (
    <Card className="shadow-lg">
      <CardContent className="flex flex-col gap-3">
        <div className="flex gap-2">
          <Input className="bg-[#f3f3f5] px-3 py-1 h-9" placeholder="Enter email address..."/>
          <Button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 h-9">
            {" "}
            <Plus /> Add Account
          </Button>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-800" htmlFor="">Refresh Due Date</label>
            <Input className="bg-[#f3f3f5] px-3 py-1 h-9"  type="date" />
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-800" htmlFor="">Refresh Due Time</label>
            <Input className="bg-[#f3f3f5] px-3 py-1 h-9"  type="time" />
          </div>
        </div>
        <p className="flex items-center text-xs text-gray-500 italic">
          <span>
            <Lightbulb size={17} className="text-yellow-500"/>
          </span>
          Specify when this account needs to be refreshed
        </p>
      </CardContent>
    </Card>
  );
}

export default AddDetailsCard;
