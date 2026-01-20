import { useState } from "react";
import { Input } from "./components/Input.jsx";
import { Button } from "./components/Button.jsx";

import { Success } from "./components/Success.jsx";

export default function App() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState("email");

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  //^ -Start of the string
  //[^\s@]+ - before@ (not space not@)
  //@ - must contain exactly one
  //[^\s@]+ -domain name(not space not @)
  //\. - dot
  //[^\s@]+ - tld(com ,in,org,co.uk)
  //$ - end of string



  if (step === "success") {
    return <Success />;
  }

  return (
    <div className="min-h-screen bg-[#062c4f] flex items-center justify-center">
      <div className="w-full max-w-md bg-[#0b3a63] rounded-xl p-8 text-center space-y-6">

        <h1 className="text-2xl font-semibold text-white">
          Let’s Get Started
        </h1>

        <Input
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          text="Continue"
          disabled={!isValidEmail}
          onClick={() => setStep("success")}
        />

      </div>
    </div>
  );
}
