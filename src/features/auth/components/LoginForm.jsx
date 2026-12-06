"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
} from "react-icons/fi";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";


export default function LoginForm({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!onLogin) {
      setMessage("سرویس ورود هنوز متصل نشده است.");
      return;
    }

    onLogin(new FormData(event.currentTarget));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      {/* IDENTIFIER */}

      <div className="relative">
        <FiMail
          size={20}
          aria-hidden="true"
          className="
            pointer-events-none
            absolute right-4 top-1/2 z-10
            -translate-y-1/2
            text-brand-primary
          "
        />

        <Input
          variant="luxury"
          name="identifier"
          placeholder="ایمیل یا شماره موبایل"
          aria-label="ایمیل یا شماره موبایل"
          autoComplete="username"
          required
        />
      </div>

      {/* PASSWORD */}

      <div className="relative">
        <FiLock
          size={20}
          aria-hidden="true"
          className="
            pointer-events-none
            absolute right-4 top-1/2 z-10
            -translate-y-1/2
            text-brand-primary
          "
        />

        <Input
          variant="luxury"
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="رمز عبور"
          aria-label="رمز عبور"
          autoComplete="current-password"
          required
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={
            showPassword ? "پنهان کردن رمز" : "نمایش رمز"
          }
          className="
            absolute left-4 top-1/2
            -translate-y-1/2
            cursor-pointer
            text-text-secondary
            hover:text-brand-primary
          "
        >
          {showPassword ? (
            <FiEyeOff size={20} />
          ) : (
            <FiEye size={20} />
          )}
        </button>
      </div>

      {/* REMEMBER & RECOVERY */}

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            name="rememberMe"
            className="size-4 accent-brand-primary"
          />

          <span className="text-text-secondary">
            مرا به خاطر بسپار
          </span>
        </label>

        <Link
          href="/forgot-password"
          className="
            font-medium text-brand-primary
            hover:text-brand-primary-active
          "
        >
          فراموشی رمز عبور؟
        </Link>
      </div>

      {/* SUBMIT */}

      <Button
        type="submit"
        variant="luxury"
        className="mt-3 h-13 w-full"
      >
        <FiLogIn size={20} aria-hidden="true" />
        ورود به حساب کاربری
      </Button>

      {message && (
        <p role="status" className="text-sm text-text-secondary">
          {message}
        </p>
      )}
    </form>
  );
}