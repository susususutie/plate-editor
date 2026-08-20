import { BaseEquationPlugin, BaseInlineEquationPlugin } from "@platejs/math";

import { EquationElementStatic, InlineEquationElementStatic } from "./node-static";

export const BaseMathKit = [
  BaseInlineEquationPlugin.withComponent(InlineEquationElementStatic),
  BaseEquationPlugin.withComponent(EquationElementStatic),
];
