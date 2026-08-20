import { BaseTocPlugin } from "@platejs/toc";

import { TocElementStatic } from "./node-static";

export const BaseTocKit = [BaseTocPlugin.withComponent(TocElementStatic)];
