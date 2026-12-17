export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        action="/api/login"
        method="post"
        className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-xl"
      >
        <h1 className="text-xl font-bold text-foreground">Ragnarok Memes</h1>
        <p className="mt-1 text-sm text-muted">Private dashboard — enter the password to continue.</p>

        <input
          type="password"
          name="password"
          autoFocus
          placeholder="Password"
          className="mt-6 w-full rounded-xl border border-border bg-input px-4 py-2.5 text-foreground outline-none focus:border-accent"
        />

        {error && <p className="mt-3 text-sm text-danger">Wrong password.</p>}

        <button
          type="submit"
          className="mt-4 w-full rounded-xl bg-accent px-4 py-2.5 font-medium text-background transition hover:brightness-110"
        >
          Enter
        </button>
      </form>
    </div>
  );
}
