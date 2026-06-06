export function LoadingState({ message = "Loading" }: { message?: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#fbf7ef] px-4">
      <div className="rounded-lg border border-[#eadfce] bg-white p-6 text-center shadow-xl shadow-[#7a5a36]/10" role="status" aria-live="polite">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#d7ded4] border-t-[#1d7c65]" />
        <p className="mt-4 text-sm font-bold text-[#25352c]">{message}</p>
      </div>
    </main>
  );
}
