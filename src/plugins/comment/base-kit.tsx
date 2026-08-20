import { BaseCommentPlugin } from "@platejs/comment";

import { CommentLeafStatic } from "./node-static";

export const BaseCommentKit = [BaseCommentPlugin.withComponent(CommentLeafStatic)];
