import type { AttentionItemData } from "./attention.types";

export const attentionItems = [
  { id: "review-design-request", title: "Review design request", description: "ODCS · Awaiting approval", detail: "Review the design request before approving or requesting changes." },
  { id: "new-task-assigned", title: "New task assigned", description: "ODCS · Design", detail: "Open the assigned task to review its brief and next steps." },
  { id: "creative-revision", title: "Revision requested", description: "ODCS Design · Feedback received", detail: "Review the requested revisions and feedback." },
  { id: "creative-deadline", title: "Upcoming deadline", description: "ODCS Design · Deadline approaching", detail: "Review the task and its upcoming deadline." },
] as const satisfies readonly AttentionItemData[];

export const roleAttentionItems = {
  user: [
    { id: "user-review-design", title: "Review the design", description: "December campaign", detail: "Review the submitted design and provide feedback.", priority: 2, scheduledAt: Date.UTC(2026, 11, 8) },
    { id: "user-complete-brief", title: "Complete the brief", description: "Retail poster", detail: "Provide the missing information so the creative team can continue.", priority: 2, scheduledAt: Date.UTC(2026, 11, 9) },
    { id: "user-revision", title: "Review the revision", description: "Social media artwork", detail: "Review the revision update from the creative team.", priority: 1, scheduledAt: Date.UTC(2026, 11, 9) },
    { id: "user-confirm-result", title: "Confirm delivery", description: "Event recap video", detail: "Review and confirm the completed work.", priority: 1, scheduledAt: Date.UTC(2026, 11, 10) },
  ],
  leader: [
    { id: "leader-review-feedback", title: "Review submitted design", description: "ODCS Design · Internal review", detail: "Review the assigned design output within your authorized scope." },
    { id: "leader-confirm-meeting", title: "Reply to assigned ticket", description: "Help & Support · Awaiting response", detail: "Open your assigned support ticket and respond to the reporter." },
  ],
  admin: [
    { id: "admin-confirm-account", title: "Follow up login issue", description: "Help & Support · Assigned to you", detail: "Review the assigned login ticket and record the authorized follow-up." },
    { id: "admin-suspension", title: "Review account suspension", description: "Administration · Decision required", detail: "Review the suspension request and account details." },
  ],
} as const satisfies Record<string, readonly AttentionItemData[]>;

export function getUserAttentionPreview(items: readonly AttentionItemData[]) {
  return [...items]
    .sort((first, second) =>
      (second.priority ?? 0) - (first.priority ?? 0) ||
      (first.scheduledAt ?? Infinity) - (second.scheduledAt ?? Infinity)
    )
    .slice(0, 4);
}

export const allAttentionItems = [
  ...attentionItems,
  ...roleAttentionItems.user,
  ...roleAttentionItems.leader,
  ...roleAttentionItems.admin,
];
