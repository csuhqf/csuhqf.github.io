import type { MomentsConfig } from "../types/momentsConfig.ts";
import { withUserConfig } from "../utils/config-overlay.ts";

export const momentsConfig: MomentsConfig = withUserConfig("moments", {
	enable: true,
	title: "日志",
	description: "随手记录的日常：科研、生活与旅途。",
});
