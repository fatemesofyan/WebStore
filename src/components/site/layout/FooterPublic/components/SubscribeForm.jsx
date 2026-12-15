"use client";

import React, { useState } from "react";
import Input from "../../../../ui/Input/Input";
import Button from "../../../../ui/Button/Button";


export default function SubscribeForm() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex w-full max-w-md max-sm:mx-auto flex-col items-center justify-center">

      <div className="flex w-full max-w-md flex-col">
        <h2 className="text-sm font-semibold text-text-secondary max-sm:text-center">
          از عطرهای تازه و خبرهای ممورا باخبر شوید.
        </h2>

        <div className="relative mt-2 sm:mt-4 w-full">
          <Input
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            className="pl-2 max-sm:pl-24!"
          />

          <Button
            variant="newsletter"
            type="submit"
            className="absolute left-2 top-1/2 -translate-y-1/2 px-5 py-2"
          >
            ثبت
          </Button>
        </div>
      </div>

    </div>
  );
}