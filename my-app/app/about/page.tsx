import React from "react";

export default function AboutPage() {
  return (
    <main className="space-y-4 mx-auto px-4 py-10 max-w-4xl">
      <h1 className="font-semibold text-3xl tracking-tight">About</h1>
      <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
        This is the about page. You can describe yourself, your project, or your
        company here. Because this page is part of the app router, it
        automatically uses the shared navbar and footer.
      </p>
    </main>
  );
}


