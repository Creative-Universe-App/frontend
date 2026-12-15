import { getPrototypeIdentity } from "@/providers/prototypeIdentity";
import type { HomeRole } from "./home.types";
import { greetingData } from "./home.data";
import { attentionItems, roleAttentionItems } from "./AttentionPanel";
import { getUserAttentionPreview } from "./AttentionPanel/attention.data";
import { operationalItems } from "@/components/OperationalAttention";

const homeConfig = {
  creative: { greeting: greetingData, attention: attentionItems, operationalRole: null, defaultCard: "workflow" },
  user: { greeting: { ...greetingData, division: getPrototypeIdentity("user").division }, attention: getUserAttentionPreview(roleAttentionItems.user), operationalRole: null, defaultCard: "requests" },
  leader: { greeting: { ...greetingData, division: getPrototypeIdentity("leader").division }, attention: roleAttentionItems.leader, operationalRole: "leader", defaultCard: "team-workflow" },
  admin: { greeting: { ...greetingData, division: getPrototypeIdentity("admin").division }, attention: roleAttentionItems.admin, operationalRole: "admin", defaultCard: "admin-dashboard" },
} as const;

export function getHomeConfig(role: HomeRole) {
  const config = homeConfig[role];
  return { ...config, operational: config.operationalRole ? operationalItems[config.operationalRole] : [] };
}
