import { currentUser } from "@/lib/auth";
import { audit, db } from "@/lib/db";
import { can, isStaff } from "@/lib/permissions";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, u = await currentUser();
  if (!u || !/^[0-9a-f-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const [d] = await db()`select d.*, c.tier from documents d left join clients c on c.id = d.client_id where d.id = ${id}`;
  const own = d && d.visible_to_owner && ((u.client_id && d.client_id === u.client_id) || (u.candidate_id && d.candidate_id === u.candidate_id));
  const staff = d && isStaff(u.role) && can(u.role, "documents.read") && (d.tier !== "privilege" || can(u.role, "privilege.read"));
  if (!own && !staff) return new Response(null, { status: 404 });
  if (staff) await audit(u.id, "document.consulte", "documents", id);
  return new Response(new Uint8Array(d.data), { headers: { "Content-Type": d.mime, "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(d.name)}`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
