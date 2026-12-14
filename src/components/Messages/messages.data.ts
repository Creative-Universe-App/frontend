import type { Conversation, MessagePerson, ThreadMessage } from "./messages.types";

// Default avatar image used in the official React Spectrum Avatar example.
export const defaultAvatarSrc = "https://i.imgur.com/kJOwAdv.png";

const conversationFixtures: Conversation[] = [
  {
    id: "creative-team",
    isGroup: true,
    isPinned: true,
    name: "Creative Team",
    avatarSrc: defaultAvatarSrc,
    preview: "Can you share the updated design files?",
    body: "Hi! Can you share the updated design files? We would like to review the latest version before the next team meeting.",
    time: "5m",
    isRead: false,
  },
  {
    id: "alex",
    isPinned: true,
    name: "Alex Morgan",
    avatarSrc: defaultAvatarSrc,
    preview: "The latest feedback is ready for review.",
    body: "The latest feedback is ready for review. Let me know what you think about the new direction.",
    time: "1h",
    isRead: false,
  },
  {
    id: "jordan",
    name: "Jordan Lee",
    avatarSrc: defaultAvatarSrc,
    preview: "Thanks for the update!",
    body: "Thanks for the update! Everything looks good on my end.",
    time: "1d",
    isRead: true,
  },
  {
    id: "sam",
    name: "Sam Rivera",
    avatarSrc: defaultAvatarSrc,
    preview: "I have uploaded the final assets.",
    body: "I have uploaded the final assets to the shared project folder.",
    time: "2d",
    isRead: true,
  },
  {
    id: "taylor",
    name: "Taylor Kim",
    avatarSrc: defaultAvatarSrc,
    preview: "See you at the next review.",
    body: "See you at the next review. I will bring the updated concepts.",
    time: "3d",
    isRead: true,
  },
  {
    id: "nina",
    name: "Nina Hart",
    avatarSrc: defaultAvatarSrc,
    preview: "Could you review the final key visual?",
    body: "The final key visual is ready. Could you review the composition and headline before we export?",
    time: "3d",
    isRead: false,
  },
  {
    id: "leo",
    name: "Leo Bennett",
    avatarSrc: defaultAvatarSrc,
    preview: "The product render is ready.",
    body: "The product render is ready in the shared folder. I have also included the transparent version.",
    time: "3d",
    isRead: true,
  },
  {
    id: "studio-team",
    name: "Studio Team",
    avatarSrc: defaultAvatarSrc,
    preview: "Tomorrow's shoot has been confirmed.",
    body: "Tomorrow's product shoot has been confirmed. Please check the shot list before the briefing.",
    time: "3d",
    isRead: false,
    isGroup: true,
  },
  {
    id: "maya",
    name: "Maya Ellis",
    avatarSrc: defaultAvatarSrc,
    preview: "I've sent the revised color palette.",
    body: "I've sent the revised color palette. Please compare it with the existing brand guidelines.",
    time: "3d",
    isRead: true,
  },
  {
    id: "noah",
    name: "Noah Brooks",
    avatarSrc: defaultAvatarSrc,
    preview: "Can we align on the next milestone?",
    body: "Can we align on the next milestone before the weekly review? I have prepared a draft timeline.",
    time: "3d",
    isRead: false,
  },
  {
    id: "sophie",
    name: "Sophie Reed",
    avatarSrc: defaultAvatarSrc,
    preview: "Thanks, the artwork looks great.",
    body: "Thanks, the artwork looks great. We can proceed with the final export.",
    time: "4d",
    isRead: true,
  },
  {
    id: "ethan",
    name: "Ethan Cole",
    avatarSrc: defaultAvatarSrc,
    preview: "Please check the mobile layout.",
    body: "Please check the mobile layout, especially the long title and the spacing around the action buttons.",
    time: "4d",
    isRead: false,
  },
  {
    id: "campaign-team",
    name: "Campaign Team",
    avatarSrc: defaultAvatarSrc,
    preview: "The launch checklist is updated.",
    body: "The launch checklist is updated. Please review the remaining creative deliverables.",
    time: "4d",
    isRead: true,
    isGroup: true,
  },
  {
    id: "isabel",
    name: "Isabel Park",
    avatarSrc: defaultAvatarSrc,
    preview: "The typography reference is attached.",
    body: "The typography reference is in the project folder. Let's use it for the next design iteration.",
    time: "4d",
    isRead: true,
  },
  {
    id: "daniel",
    name: "Daniel Hayes",
    avatarSrc: defaultAvatarSrc,
    preview: "Can you share the source file?",
    body: "Can you share the source file with the editable layers? We need to prepare a second format.",
    time: "4d",
    isRead: false,
  },
  {
    id: "morgan",
    name: "Morgan Ellis",
    avatarSrc: defaultAvatarSrc,
    preview: "The project brief is ready.",
    body: "The project brief is ready for your review.",
    time: "4d",
    isRead: true,
  },
  {
    id: "casey",
    name: "Casey Brooks",
    avatarSrc: defaultAvatarSrc,
    preview: "Could you check the revised layout?",
    body: "Could you check the revised layout before we share it with the team?",
    time: "5d",
    isRead: false,
  },
  {
    id: "brand-team",
    name: "Brand Team",
    avatarSrc: defaultAvatarSrc,
    preview: "The brand guidelines have been updated.",
    body: "The brand guidelines have been updated. Please use the latest version for the campaign.",
    time: "5d",
    isRead: true,
    isGroup: true,
  },
  {
    id: "riley",
    name: "Riley Chen",
    avatarSrc: defaultAvatarSrc,
    preview: "I'll send the source files shortly.",
    body: "I'll send the source files shortly. The final export is already in the project folder.",
    time: "6d",
    isRead: true,
  },
  {
    id: "avery",
    name: "Avery Patel",
    avatarSrc: defaultAvatarSrc,
    preview: "Ready for the next round of feedback.",
    body: "Ready for the next round of feedback. Please let me know which concept you prefer.",
    time: "6d",
    isRead: false,
  },
  {
    id: "production-team",
    name: "Production Team",
    avatarSrc: defaultAvatarSrc,
    preview: "The production schedule is confirmed.",
    body: "The production schedule is confirmed. Please review your assigned deliverables.",
    time: "1w",
    isRead: false,
    isGroup: true,
  },
  {
    id: "jamie",
    name: "Jamie Park",
    avatarSrc: defaultAvatarSrc,
    preview: "Please review the new references.",
    body: "Please review the new references in the moodboard when you have a moment.",
    time: "1w",
    isRead: true,
  },
  {
    id: "drew",
    name: "Drew Wilson",
    avatarSrc: defaultAvatarSrc,
    preview: "The presentation is ready.",
    body: "The presentation is ready for tomorrow's internal review.",
    time: "1w",
    isRead: false,
  },
  {
    id: "content-team",
    name: "Content Team",
    avatarSrc: defaultAvatarSrc,
    preview: "Copy revisions are complete.",
    body: "Copy revisions are complete. The updated copy is ready for design.",
    time: "2w",
    isRead: false,
    isGroup: true,
  },
  {
    id: "quinn",
    name: "Quinn Adams",
    avatarSrc: defaultAvatarSrc,
    preview: "Thanks for sharing the concept.",
    body: "Thanks for sharing the concept. I'll review it with the stakeholders.",
    time: "2w",
    isRead: true,
  },
  {
    id: "robin",
    name: "Robin Miller",
    avatarSrc: defaultAvatarSrc,
    preview: "Let me know if you need anything else.",
    body: "Let me know if you need anything else for the final delivery.",
    time: "2w",
    isRead: true,
  },
];

const personRoles: Record<string, string> = {
  alex: "Creative Designer",
  jordan: "Creative Leader",
  sam: "Graphic Designer",
  taylor: "Motion Designer",
  morgan: "Creative Designer",
  casey: "UI Designer",
  riley: "Photographer",
  avery: "Brand Designer",
  jamie: "Creative Designer",
  drew: "Art Director",
  quinn: "Content Specialist",
  robin: "Project Coordinator",
};

// Keep the Messages preview focused on one group and one direct conversation.
export const initialConversations = conversationFixtures.filter(item =>
  item.id === "creative-team" || item.id === "alex"
);

export const messagePeople: MessagePerson[] = [
  ...conversationFixtures.filter(item => !item.isGroup).map(item => ({
    id: item.id,
    name: item.name,
    avatarSrc: item.avatarSrc,
    role: personRoles[item.id] ?? "Creative Team",
  })),
  { id: "cameron", name: "Cameron Reed", role: "Graphic Designer", avatarSrc: defaultAvatarSrc },
  { id: "skyler", name: "Skyler Bennett", role: "Video Editor", avatarSrc: defaultAvatarSrc },
  { id: "blake", name: "Blake Foster", role: "Creative Designer", avatarSrc: defaultAvatarSrc },
];

export function createDirectDraft(person: MessagePerson): Conversation {
  return {
    id: person.id,
    name: person.name,
    avatarSrc: person.avatarSrc,
    preview: "",
    body: "",
    time: "",
    isRead: true,
    messages: [],
  };
}

// Fixed timestamps for the prototype fixtures, consistent with their sample ages.
const fixtureDates: Record<string, string> = {
  "5m": "2026-12-08T21:18:00+07:00",
  "1h": "2026-12-08T20:23:00+07:00",
  "1d": "2026-12-07T12:00:00+07:00",
  "2d": "2026-12-06T12:00:00+07:00",
  "3d": "2026-12-05T12:00:00+07:00",
  "4d": "2026-12-04T12:00:00+07:00",
  "5d": "2026-12-03T12:00:00+07:00",
  "6d": "2026-12-02T12:00:00+07:00",
  "1w": "2026-12-01T12:00:00+07:00",
  "2w": "2026-11-24T12:00:00+07:00",
};

export function getThreadMessages(conversation: Conversation): ThreadMessage[] {
  if (conversation.messages) return conversation.messages;
  const initial: ThreadMessage = {
    id: `${conversation.id}-initial`,
    sender: conversation.isGroup ? "Alex Morgan" : conversation.name,
    text: conversation.body, time: conversation.time, sentAt: fixtureDates[conversation.time] ?? fixtureDates["5m"], isOwn: false,
  };
  if (conversation.id === "creative-team" || conversation.id === "alex") {
    const group = conversation.isGroup;
    const other = group ? "Alex Morgan" : conversation.name;
    const samples = [
      [other, "Morning! The campaign review is scheduled for tomorrow."],
      ["You", "Thanks for the update. I will prepare the latest visual direction."],
      [other, "Great. Please include the mobile layouts and the revised product images."],
      ["You", "Sure!"],
      [group ? "Cameron Reed" : other, "I have uploaded the first set of assets to the shared project folder."],
      ["You", "I will review them this afternoon and share any feedback here."],
      [other, "The updated colors look much better. Could we also check the spacing around the headline?"],
      ["You", "Yes, I will adjust the spacing and update the preview before the review."],
      [group ? "Skyler Bennett" : other, "The video thumbnails are ready as well."],
      ["You", "Perfect. Let us include those in the review."],
      [other, "Here is a longer note for the team: please check how the layout adapts to smaller screens, especially when the content wraps onto several lines."],
      ["You", "Got it. I will check the desktop and mobile versions."],
    ];
    return samples.map(([sender, text], index) => ({
      id: `${conversation.id}-sample-${index + 1}`,
      sender,
      text,
      time: `${10 + Math.floor(index / 4)}:${String((index % 4) * 12).padStart(2, "0")}`,
      sentAt: `2026-12-${index < 6 ? "07" : "08"}T${String(10 + Math.floor(index / 4)).padStart(2, "0")}:${String((index % 4) * 12).padStart(2, "0")}:00+07:00`,
      isOwn: sender === "You",
    }));
  }
  return [initial];
}
