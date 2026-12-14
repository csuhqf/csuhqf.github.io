import type { TrackDescriptor } from "@/types/musicConfig";

/**
 * 侧栏音乐本地曲目数据源。
 * 遵循「零额外负担」原则：配置与数据解耦，此处专用于管理本地曲目列表。
 *
 * 添加曲目：在 musicTracks 中追加一项即可：
 * - id: 唯一标识
 * - title: 曲目标题
 * - artist: 艺术家（可选）
 * - cover: 封面图地址（可选；推荐相对 /src，亦支持 /public 或绝对 URL）
 * - source: 音频文件地址（相对 /public 或绝对 URL）
 * - duration: 曲目时长（秒，可选）
 */
export const musicTracks: readonly TrackDescriptor[] = [
	{
		id: "romance-anonimo",
		title: "爱的罗曼史 Romance Anónimo",
		artist: "Jim Greeninger",
		cover: "/favicon/pomelo-512.png",
		source: "/assets/music/url/romance.mp3",
		duration: 167,
	},
	{
		id: "recuerdos-de-la-alhambra",
		title: "阿尔罕布拉宫的回忆 Recuerdos de la Alhambra",
		artist: "Carlo Alberto Boni",
		cover: "/favicon/pomelo-512.png",
		source: "/assets/music/url/recuerdos.mp3",
		duration: 240,
	},
	{
		id: "gran-vals",
		title: "大圆舞曲 Gran Vals",
		artist: "Joni Ikäläinen",
		cover: "/favicon/pomelo-512.png",
		source: "/assets/music/url/gran-vals.mp3",
		duration: 182,
	},
];
