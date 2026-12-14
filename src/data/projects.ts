/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "underground-rs",
		title: "Remote Sensing Detection for Underground Space Utilization in Complex Terrains",
		summary:
			"Core researcher, National Key R&D Program of China (2022YFB3903602). Integrated high-precision InSAR deformation with multi-resolution optical imagery for intelligent deformation identification in border and mining areas, with field investigations in Tibet.",
		category: "research",
		phase: "building",
		technologies: ["InSAR", "Optical RS", "GIS", "Field Survey"],
		icon: "material-symbols:satellite-alt-outline-rounded",
		featured: true,
		year: "2023–",
	},
	{
		key: "multi-ref-mtinsar",
		title: "MT-InSAR Deformation Solution with Multi-Reference Point Constraints",
		summary:
			"Project leader, graduate innovation project (university & provincial level). Semi-quantitative model and automatic selection of multiple reference points under non-equal precision observations to improve MT-InSAR accuracy.",
		category: "research",
		phase: "building",
		technologies: ["MT-InSAR", "Time-Series", "Python"],
		icon: "material-symbols:timeline-rounded",
		featured: true,
		year: "2023–",
	},
	{
		key: "valley-width",
		title: "Meteorological Correction Model for Automated Valley Width Deformation Monitoring",
		summary:
			"Project leader, National Undergraduate Innovation Training Program (Excellent). Adaptive full-day trend error model plus robust Kalman filter and weighted least squares for automated all-weather ranging.",
		category: "research",
		phase: "shipped",
		technologies: ["EDM", "Kalman Filter", "Least Squares"],
		icon: "material-symbols:straighten-outline-rounded",
		year: "2021–2022",
	},
	{
		key: "rstiff",
		title: "rstiff",
		summary:
			"High-precision, type-preserving GeoTiff processing library for Rust: automatic data type preservation, smart NoData handling, reprojection and vector-based cropping.",
		category: "opensource",
		phase: "building",
		technologies: ["Rust", "GDAL", "ndarray"],
		icon: "simple-icons:rust",
		featured: true,
		repository: "https://github.com/csuhqf/rstiff",
		website: "https://crates.io/crates/rstiff",
		year: "2025–",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
