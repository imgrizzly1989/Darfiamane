export const STAFF_ROLES = ["super_admin", "direction", "responsable_agence", "commercial", "recruteur", "responsable_privilege", "comptabilite", "support"] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];
export const ROLE_LABEL: Record<string, string> = {
  super_admin: "Super administrateur", direction: "Direction", responsable_agence: "Responsable d'agence", commercial: "Commercial",
  recruteur: "Recruteur", responsable_privilege: "Responsable Privilege", comptabilite: "Comptabilité", support: "Support", client: "Client", candidat: "Candidat",
};
export type Perm =
  | "requests.read" | "requests.write" | "privilege.read" | "clients.read" | "clients.write"
  | "candidates.read" | "candidates.write" | "candidates.contact" | "documents.read" | "quotes.read" | "quotes.write"
  | "reports.read" | "export" | "content.manage" | "partners.read" | "users.manage" | "audit.read";

/** Moindre privilège : chaque rôle ne reçoit que ce que son métier demande. */
const GRANTS: Record<StaffRole, Perm[] | "*"> = {
  super_admin: "*",
  direction: ["requests.read", "requests.write", "privilege.read", "clients.read", "clients.write", "candidates.read", "candidates.contact", "documents.read", "quotes.read", "quotes.write", "reports.read", "export", "content.manage", "partners.read", "audit.read"],
  responsable_agence: ["requests.read", "requests.write", "clients.read", "clients.write", "candidates.read", "candidates.write", "candidates.contact", "documents.read", "quotes.read", "quotes.write", "reports.read", "export", "content.manage", "partners.read"],
  commercial: ["requests.read", "requests.write", "clients.read", "clients.write", "candidates.read", "quotes.read", "quotes.write", "partners.read"],
  recruteur: ["requests.read", "requests.write", "candidates.read", "candidates.write", "candidates.contact", "documents.read"],
  responsable_privilege: ["requests.read", "requests.write", "privilege.read", "clients.read", "clients.write", "candidates.read", "candidates.contact", "documents.read", "quotes.read", "quotes.write", "partners.read"],
  comptabilite: ["quotes.read", "quotes.write", "reports.read"],
  support: ["requests.read", "clients.read"],
};
export const isStaff = (role: string): role is StaffRole => (STAFF_ROLES as readonly string[]).includes(role);
export function can(role: string, perm: Perm) {
  if (!isStaff(role)) return false;
  const g = GRANTS[role];
  return g === "*" || g.includes(perm);
}
