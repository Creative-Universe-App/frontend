import type { WorkspaceByRole } from "./workspace.types";

// UI fixtures only. The owning modules will supply status, dates and permission-filtered actions.
export const workspaceByRole = {
  creative: {
    primary: {
      title: "Active Work",
      items: [
        { id: "design-campaign", title: "JETE product campaign", description: "ODCS Design · Campaign artwork", status: "In progress", detail: "Continue the assigned artwork and prepare the next version for internal review." },
        { id: "design-packaging", title: "Product packaging update", description: "ODCS Design · Assigned task", status: "Queued", detail: "Review the accepted brief and start when the task becomes eligible." },
        { id: "retail-kv", title: "Store opening key visual", description: "Retail Store · KV task", status: "Design", detail: "Continue the assigned KV work and follow the task's authorized review workflow." },
        { id: "design-social", title: "Social campaign artwork", description: "ODCS Design · Social campaign", status: "Queued", detail: "Review the brief and prepare the assigned social campaign artwork." },
      ],
    },
    upcoming: [
      { id: "campaign-due", title: "Campaign artwork", description: "ODCS Design", schedule: { day: "Today", time: "16:00" }, detail: "Target deadline from the source task. Open the owning module when connected." },
      { id: "kv-due", title: "Retail KV delivery", description: "Retail Store", schedule: { day: "Tomorrow" }, detail: "Target delivery date from the assigned KV task." },
    ],
    actions: [
      { id: "open-work", title: "Open my work", description: "Open assigned ODCS work." },
      { id: "open-report", title: "My report", description: "Read your published Creative Space report according to its visibility rules." },
    ],
    access: [
      { id: "odcs", title: "ODCS", description: "Design requests, assigned tasks and review." },
      { id: "creative-space", title: "Creative Space", description: "Member directory and authorized reports." },
      { id: "retail", title: "Retail Store", description: "Assigned KV tasks and authorized store information." },
    ],
  },
  user: {
    primary: {
      title: "My Requests",
      items: [
        { id: "request-campaign", title: "December campaign", description: "ODCS Design", status: "In progress", detail: "Follow the progress of your accepted design request." },
        { id: "request-video", title: "Product launch video", description: "ODCS Video", status: "Production", detail: "Follow the authorized production timeline and upcoming review." },
        { id: "request-photo", title: "Product photography", description: "ODCS Photo", status: "Scheduled", detail: "Review the scheduled photo session for your request." },
        { id: "request-social", title: "Social media artwork", description: "ODCS Design", status: "In review", detail: "Review the submitted artwork for your campaign." },
        { id: "request-recap", title: "Event recap video", description: "ODCS Video", status: "Completed", detail: "Review the delivered final video." },
      ],
    },
    upcoming: [
      { id: "photo-session", title: "Product photography", description: "ODCS Photo", schedule: { day: "Tomorrow", time: "10:00" }, detail: "Scheduled photo session for your request." },
      { id: "packaging-review", title: "Packaging design review", description: "ODCS Design", schedule: { day: "Wed, 9 Dec", time: "14:00" }, detail: "Review the packaging design on the scheduled date." },
      { id: "video-brief-review", title: "Video brief review", description: "ODCS Video", schedule: { day: "Thu, 10 Dec", time: "09:30" }, detail: "Review the production brief before it is approved." },
    ],
    actions: [
      { id: "request-design", icon: "design", title: "Request Design", shortLabel: "Design", supportingText: "Brand & social", description: "Start a Design request in ODCS." },
      { id: "request-video", icon: "video", title: "Request Video", shortLabel: "Video", supportingText: "Social & internal", description: "Start a Video request in ODCS." },
      { id: "request-photo", icon: "photo", title: "Request Photo", shortLabel: "Photo", supportingText: "Product & model", description: "Start a Photo request in ODCS." },
    ],
    access: [
      { id: "support", title: "Help & Support", description: "Find help or report an issue" },
      { id: "my-tickets", title: "My tickets", description: "Track open and past tickets" },
    ],
  },
  leader: {
    dashboard: { id: "leadership", title: "Leadership Dashboard", description: "Decision queues, Creative members and work records within your scope." },
    upcoming: [
      { id: "assessment", title: "Monthly assessment", description: "Creative Space", schedule: { day: "This month" }, detail: "Open the assessment period and complete the authorized evaluation." },
      { id: "store-opening", title: "Store opening", description: "Retail Store", schedule: { day: "Tomorrow" }, detail: "Review the authorized store opening timeline." },
    ],
    actions: [
      { id: "big-project", title: "New Big Project", description: "Create a CEO-directed Big Project in ODCS within leadership authority." },
      { id: "create-form", title: "Create Form", description: "Create and publish a form when authorized." },
      { id: "review-assessment", title: "Assessment", description: "Open the assessment area for the members and aspects you may evaluate." },
    ],
    access: [
      { id: "odcs", title: "ODCS", description: "Creative work and review within your authorized scope." },
      { id: "creative-space", title: "Creative Space", description: "Member directory, assessment and reports." },
      { id: "retail", title: "Retail Store", description: "Authorized KV and store timeline." },
      { id: "support", title: "Support queue", description: "Open the shared support queue." },
    ],
  },
  admin: {
    dashboard: { id: "admin-dashboard", title: "Admin Dashboard", description: "Accounts, access, support and system operations." },
    actions: [
      { id: "manage-accounts", title: "Manage accounts", description: "Open the account directory and authorized account actions." },
      { id: "support-queue", title: "Support queue", description: "Review incoming support tickets, including login issues." },
      { id: "create-form", title: "Create Form", description: "Create a form with the authorized publication options." },
    ],
    access: [
      { id: "permissions", title: "Permissions", description: "Manage authorized access and additional permissions." },
      { id: "activity", title: "Activity log", description: "Review authorized audit history in Admin Dashboard." },
      { id: "operations", title: "System operations", description: "Review service status and maintenance in Admin Dashboard." },
    ],
  },
} satisfies WorkspaceByRole;
