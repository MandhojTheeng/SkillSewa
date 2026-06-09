import type { ErrorComponentProps } from "@tanstack/react-router";

export function ErrorPage({ error }: ErrorComponentProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f7ff] px-5 text-[#17151f]">
      <div className="max-w-xl rounded-3xl border border-[#27187E]/10 bg-white p-8 text-center shadow-[0_20px_70px_rgba(39,24,126,0.08)]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#27187E]/70">
          Something went wrong
        </p>

        <h1 className="mt-4 text-3xl font-black tracking-[-0.045em]">
          Page error
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#625d6f]">
          {error instanceof Error
            ? error.message
            : "An unexpected error occurred."}
        </p>

        <a
          href="/"
          className="mt-6 inline-flex rounded-full bg-[#27187E] px-5 py-3 text-sm font-semibold text-white"
        >
          Back to home
        </a>
      </div>
    </div>
  );
}

export default ErrorPage;