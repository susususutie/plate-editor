import { BaseCalloutPlugin } from "@platejs/callout";

import { CalloutElementStatic } from "./node-static";

export const BaseCalloutKit = [BaseCalloutPlugin.withComponent(CalloutElementStatic)];
