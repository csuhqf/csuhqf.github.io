import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/profile/avatar.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "何奇峰",
	bio: "中南大学博士研究生，合成孔径雷达干涉测量，形变监测",
	links: [
		{
			name: "邮箱",
			icon: "fa7-solid:envelope",
			url: "mailto:heqifeng@csu.edu.cn",
		},
		{
			name: "谷歌学术",
			icon: "simple-icons:googlescholar",
			url: "https://scholar.google.com/citations?user=1wLPNNUAAAAJ&hl=zh-CN",
		},
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/csuhqf",
		},
		{
			name: "哔哩哔哩",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/434466317",
		},
		{
			name: "博客园",
			icon: "fa7-solid:blog",
			url: "https://www.cnblogs.com/heqifeng",
		},
	],
});
