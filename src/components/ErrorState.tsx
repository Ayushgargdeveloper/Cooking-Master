import Link from "next/link";

export function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <section className="mx-auto max-w-xl rounded-lg border border-[#f2b8ad] bg-white p-6 shadow-xl shadow-[#7a5a36]/10" role="alert" aria-labelledby="error-heading">
      <h1 id="error-heading" className="text-2xl font-bold text-[#7a271a]">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-[#405047]">{message}</p>
      <Link className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#d84a2b] px-5 py-3 text-sm font-black text-white" href="/">
        Return to planner
      </Link>
    </section>
  );
}
