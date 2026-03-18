export default function AdminHomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-10 text-zinc-50">
      <main className="w-full max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
        <p className="mt-3 text-zinc-300">
          You are on the admin route tree. On <span className="font-medium">admin.</span>{" "}
          subdomain requests are rewritten here automatically.
        </p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-zinc-200">
          <div className="font-medium">Try:</div>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Open <span className="font-medium">Application → Manifest</span> in DevTools.
            </li>
            <li>
              Verify the manifest <span className="font-medium">name</span> is “Admin App”.
            </li>
            <li>
              Install; it should install as a separate app from the consumer domain.
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}

