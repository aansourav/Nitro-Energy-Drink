import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a note to Nitro. This form is a demo and stays on the page.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-md text-center">
      <h1 className="font-display text-6xl leading-none tracking-[-0.03em] text-nitro min-[420px]:text-7xl md:text-8xl">
        Contact
      </h1>
      <p className="mt-6 font-outfit text-base leading-normal">
        Write a name, an email, and a message. Sending confirms on this page.
      </p>
      <ContactForm />
    </article>
  );
}
