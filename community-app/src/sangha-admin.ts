/* ============================================================
   SANGHA — admin store
   Thin calls into sangha-api, used only by the Admin screen. Nothing
   is cached: an admin acts on the live state and the screen reloads
   after every change, so a cache would only show stale rows.
   ============================================================ */
import type { Result } from "./sangha-supabase";
import {
  apiCircle, apiCircleMembers, apiHiddenAll, apiMembersSearch, apiModLog, apiMyCircles, apiRemoveMember,
  apiReportTarget, apiReports, apiSetHidden, apiSetTrust, apiUpdateReport,
  type CircleCard, type CircleMember, type HiddenAll, type HideKind, type Member, type ModLine, type ReportCard, type ReportKind, type ReportTarget, type Trust,
} from "./sangha-api";

export const SANGHA_ADMIN = {
  reports(status: "open" | "closed" | "all"): Promise<Result<ReportCard[]>> {
    return apiReports(status);
  },
  /* the server stamps closed_by and closed_at when status turns closed */
  close(id: string, note: string): Promise<Result> {
    return apiUpdateReport(id, { status: "closed", note: note.trim() });
  },
  /* reopening clears closed_by and closed_at on the server */
  reopen(id: string): Promise<Result> {
    return apiUpdateReport(id, { status: "open" });
  },
  target(kind: ReportKind, id: string): Promise<Result<ReportTarget | null>> {
    return apiReportTarget(kind, id);
  },
  hide(kind: HideKind, id: string, on: boolean): Promise<Result> {
    return apiSetHidden(kind, id, on);
  },
  setTrust(userId: string, trust: Trust): Promise<Result> {
    return apiSetTrust(userId, trust);
  },
  members(q: string): Promise<Result<Member[]>> {
    return apiMembersSearch(q);
  },
  removeMember(circleId: string, userId: string): Promise<Result> {
    return apiRemoveMember(circleId, userId);
  },
  circleMembers(circleId: string): Promise<Result<CircleMember[]>> {
    return apiCircleMembers(circleId);
  },
  myCircles(): Promise<Result<CircleCard[]>> {
    return apiMyCircles();
  },
  circle(id: string): Promise<Result<CircleCard>> {
    return apiCircle(id);
  },
  hidden(): Promise<Result<HiddenAll>> {
    return apiHiddenAll();
  },
  log(): Promise<Result<ModLine[]>> {
    return apiModLog(50);
  },
};
