import React from "react";

export default function ContactPage() {
  return (
    <main className="space-y-6 mx-auto px-4 py-10 max-w-4xl">
      <h1 className="font-semibold text-3xl tracking-tight">Contact</h1>
      <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
        Reach out to us using the details below. In a real app, you could add a
        contact form, email links, or social media here.
      </p>

      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium">Email:</span> contact@example.com
        </p>
        <p>
          <span className="font-medium">Phone:</span> +1 (000) 000-0000
        </p>
      </div>
    </main>
  );
}


