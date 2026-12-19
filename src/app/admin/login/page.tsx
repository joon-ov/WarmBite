import { redirect } from "next/navigation";
import { isAdminAuthed, isAdminConfigured } from "@/lib/admin";
import { site } from "@/lib/site";

export const instant = false;

export const metadata = { title: "Admin login" };

export default async function AdminLoginPage(props: PageProps<"/admin/login">) {
  if (!site.adminEnabled) redirect("/");
  if (!isAdminConfigured()) {
    return (
      <div className="form-wrap card" style={{ padding: "1.25rem" }}>
        <h1 style={{ maxWidth: "none", fontSize: "2rem" }}>Admin login</h1>
        <p className="muted">Set <code>ADMIN_PASSWORD</code> before using the admin view.</p>
      </div>
    );
  }
  if (await isAdminAuthed()) redirect("/admin/orders");
  const searchParams = await props.searchParams;
  const hasError = searchParams.error === "1";

  return (
    <div className="form-wrap">
      <div className="card" style={{ padding: "1.25rem" }}>
        <p className="eyebrow">Admin</p>
        <h1 style={{ maxWidth: "none", fontSize: "2.2rem" }}>Sign in</h1>
        <p className="muted" style={{ marginBottom: "1rem" }}>Read-only order view. Not public.</p>
        <form action="/api/admin/login" method="post" className="form-grid">
          <div className="field full">
            <label htmlFor="password">Admin password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          {hasError && <div className="field full"><div className="notice error" role="alert">Invalid password.</div></div>}
          <div className="field full">
            <button className="btn btn-primary" type="submit">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  );
}
