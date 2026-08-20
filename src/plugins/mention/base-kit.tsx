import { BaseMentionPlugin } from "@platejs/mention";

import { MentionElementStatic } from "./node-static";

export const BaseMentionKit = [BaseMentionPlugin.withComponent(MentionElementStatic)];
