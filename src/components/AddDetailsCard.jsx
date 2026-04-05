import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Lightbulb, Plus } from "lucide-react";
import { toast } from "sonner";

function AddDetailsCard({ setAccounts, accounts }) {
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState([
    {
      email: "",
      date: "",
      time: "",
    },
  ]);

  const handleEmailInput = (e) => {
    setEmail(e.target.value);
  };

  const handleDueDate = (e) => {
    setDate(e.target.value);
  };

  const handleDueTime = (e) => {
    setTime(e.target.value);
  };
  const onAddAccount = () => {
    const cleanEmail = email.trim().toLowerCase();
    const newErrors = {
      email: cleanEmail ? "" : "*Email is required",
      date: date ? "" : "*Date is required",
      time: time ? "" : "*Time is required",
    };

    setErrors(newErrors);
    if (newErrors.email || newErrors.date || newErrors.time) {
      return;
    }

    const exists = accounts.some((acc) => acc.email === cleanEmail);
    if (exists) {
      toast.error("Email already exists");
      return;
    }

    const refreshDate = `${date}T${time}`;
    toast.success("Account added successfully");

    setAccounts((prev) => [...prev, { email, refreshDate }]);
    setEmail("");
    setDate("");
    setTime("");
    setErrors({ email: "", date: "", time: "" });
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="flex flex-col flex-1">
            <Input
              type="email"
              className="w-full bg-[#f3f3f5] px-3 py-1 h-9"
              placeholder="Enter email address..."
              onChange={handleEmailInput}
              value={email}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>
          <Button
            className="bg-blue-600 hover:bg-blue-700 px-3 py-1 h-9"
            onClick={onAddAccount}
          >
            {" "}
            <Plus /> Add Account
          </Button>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 flex flex-col gap-1">
            <label
              className="text-xs font-medium text-gray-800"
              htmlFor="refresh-due-date"
            >
              Refresh Due Date
            </label>
            <Input
              className="bg-[#f3f3f5] px-3 py-1 h-9"
              type="date"
              value={date}
              onChange={handleDueDate}
            />
            {errors.date && (
              <p className="text-red-500 text-xs">{errors.date}</p>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <label
              className="text-xs font-medium text-gray-800"
              htmlFor="refresh-due-time"
            >
              Refresh Due Time
            </label>
            <Input
              className="bg-[#f3f3f5] px-3 py-1 h-9"
              type="time"
              value={time}
              onChange={handleDueTime}
            />
            {errors.time && (
              <p className="text-red-500 text-xs">{errors.time}</p>
            )}
          </div>
        </div>
        <p className="flex items-center text-xs text-gray-500 italic">
          <span>
            <Lightbulb size={17} className="text-yellow-500" />
          </span>
          Specify when this account needs to be refreshed
        </p>
      </CardContent>
    </Card>
  );
}

export default AddDetailsCard;
