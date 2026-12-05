"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <p className="mt-10 font-outfit text-base leading-relaxed">
        Message received. This demo keeps it on this page and does not send
        anything.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-10 flex flex-col gap-4 text-left">
      <label className="flex flex-col gap-2 font-outfit text-sm">
        Name
        <input
          name="name"
          required
          autoComplete="name"
          className="h-11 border border-white/30 bg-transparent px-3 text-base text-white"
        />
      </label>
      <label className="flex flex-col gap-2 font-outfit text-sm">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-11 border border-white/30 bg-transparent px-3 text-base text-white"
        />
      </label>
      <label className="flex flex-col gap-2 font-outfit text-sm">
        Message
        <textarea
          name="message"
          required
          rows={5}
          className="border border-white/30 bg-transparent px-3 py-2 text-base text-white"
        />
      </label>
      <button
        type="submit"
        className="mt-2 flex h-11 w-38.25 cursor-pointer items-center justify-center self-center bg-nitro font-outfit text-base font-medium text-black"
      >
        Send
      </button>
    </form>
  );
}
