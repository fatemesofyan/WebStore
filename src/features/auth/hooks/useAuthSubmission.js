"use client";

import { useRef, useState } from "react";

export default function useAuthSubmission({ validate, submit, onSuccess }) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const inFlight = useRef(false);

  function clearError(name) {
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current || succeeded) return;
    const form = event.currentTarget;
    const { errors: nextErrors, payload } = validate(new FormData(form));
    setErrors(nextErrors);
    setMessage("");
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.elements.namedItem(firstError)?.focus();
      return;
    }

    inFlight.current = true;
    setPending(true);
    try {
      const result = await submit(payload);
      if (result?.success !== true) {
        setMessage(result?.message || "در انجام درخواست مشکلی پیش آمد.");
        return;
      }
      form.reset();
      setSucceeded(true);
      onSuccess?.();
    } catch {
      setMessage("در انجام درخواست مشکلی پیش آمد. دوباره تلاش کنید.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return { errors, message, pending, succeeded, clearError, handleSubmit };
}
