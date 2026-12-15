---
title: "哨兵一号（Sentinel-1）按研究区涉及的 burst 范围准备 DEM"
published: 2026-12-15
description: "根据研究区范围和轨道号，从 OPERA burst 数据库找出涉及的 Sentinel-1 burst，生成刚好覆盖这些 burst 的 DEM 范围，可选用 sardem 下载 DEM 并绘制范围图的 Python 脚本。"
tags: [InSAR, Sentinel-1, DEM, Python, 自动化]
category: InSAR
---

## 前言
- **目的**：用 isce3 / COMPASS 做哨兵一号 burst 级处理（生成 CSLC）时，需要一个 DEM。我一开始***按研究区范围***下了一个 DEM，结果处理日志里出现 `limit may be insufficient` 这类提示，**DEM 不够大**。原因是 COMPASS 输出的 CSLC 覆盖的是<u>**整个 burst**</u>，而不只是研究区。可是 **burst 的范围在哪里、研究区涉及哪几个 burst**，从网页上并不能直接看出来；按整景下载 DEM 又会大出很多。为此我写了一个 Python 脚本：**输入<u>研究区经纬度范围</u>和<u>轨道号</u>，自动找出涉及的 burst，生成一个刚好覆盖这些 burst 的 DEM 范围，可选直接下载 DEM，并画出范围图**。

## 背景知识
- **burst**：哨兵一号 IW 模式用 TOPS 方式成像，每个子带（IW1、IW2、IW3）沿飞行方向被切成一段一段的 burst，每个约 20 km 长。一景 SLC 大约有 3 个子带 × 9～10 个 burst
- **burst ID**：ESA 给全球每个 burst 位置编了固定编号，同一位置不管哪颗卫星、哪天拍的，编号都一样。COMPASS 里写成 `t144_308014_iw2` 这样的形式，分别是**轨道号**、**burst 编号**和**子带**
- **OPERA burst 数据库**：NASA JPL OPERA 项目整理的 burst 数据库，记录了每个 burst 输出网格的范围（UTM 坐标）。COMPASS 生成 CSLC 时，就用它来决定每个 burst 输出多大的网格。所以 **DEM 必须覆盖这些网格**

所以思路很简单：**从数据库里找出和研究区重叠的 burst，把它们的范围合并，再留一点余量，就是需要的 DEM 范围。**

## 环境准备
所需工具与库：
- **Python3**：编程语言
- **pyproj**：把 burst 的 UTM 坐标转成经纬度
- **shapely**：判断 burst 和研究区是否重叠
- **matplotlib / numpy**：绘制范围图
- **sardem / gdal**：下载 DEM、读取 DEM 画底图（**只有下载 DEM 时才需要**）

安装命令（推荐用 conda）。只计算范围、画框线图：
```bash
conda create -n s1dem -c conda-forge python=3.12 pyproj shapely matplotlib numpy
conda activate s1dem
```
需要下载 DEM 时，再装：
```bash
conda install -c conda-forge sardem gdal
```
脚本**不依赖 isce3**，在**下载 SLC 之前**就可以运行。已经装好 isce3 环境的话，直接在里面用也可以。

## 脚本使用说明
- **脚本功能**：
  1. 自动检查 OPERA burst 数据库，没有就下载（约 50 MB），并核对 SHA256，以后所有项目共用这一份
  2. 按**轨道号 + 研究区**找出涉及的 burst，可以只看某几个子带
  3. 合并这些 burst 的范围并留出余量，输出 sardem 可以直接读取的 **WKT 文件**
  4. 画范围图：默认**只画框线**（DEM 范围、每个 burst、研究区）；加 `--download` 时调用 sardem 下载 DEM，再用 **DEM 做底图**
- **脚本使用说明查询**：
```bash
python s1_roi_burst_dem_prepare.py -h
```
![脚本使用说明](./help.png)

- **主要参数**：
  - **--bbox**：研究区范围，顺序为 西 南 东 北（经度、纬度）
  - **--path**：相对轨道号，**直接用 ASF 搜索结果里的 path**
  - **--swath**：只考虑某几个子带，如 `--swath iw2`，默认三个都算
  - **--margin**：在 burst 范围外再留的余量（度），默认 0.1
  - **--download**：调用 sardem 下载 DEM（默认不下载）
  - **--outdir**：输出目录，默认 `DEM`
  - **--overwrite**：DEM 已存在时覆盖

## 脚本使用示例
下面接着上一篇的例子：美国加州中央谷地的科科伦（Corcoran）地面沉降区，研究区范围是 西 -119.75、南 35.95、东 -119.45、北 36.20，数据是**降轨 144**。

### 1. 只计算范围，不下载 DEM
```bash
python s1_roi_burst_dem_prepare.py --bbox -119.75 35.95 -119.45 36.20 --path 144
```
第一次运行会先下载 burst 数据库，校验通过后，列出研究区涉及的 4 个 burst，以及合并后的 DEM 范围（约 1.47° × 1.16°），同时输出 WKT 文件和对应的 sardem 命令：
![终端输出](./step1.png)

生成的框线图 `DEM/coverage.png`：黑色虚线是 DEM 范围，彩色框是各个 burst，红框是研究区：
![框线图](./step1_coverage.png)

从图上可以直观地看出：
- 研究区虽然只有 0.3° × 0.25°，但每个 burst 东西方向都有 1° 多宽，所以 **DEM 必须比研究区大很多**
- 每个 burst 的框都是**略微倾斜的四边形**：数据库里存的是 UTM 坐标下的矩形，转成经纬度后就会有一点倾斜
- 相邻 burst 之间有**很大一部分重叠**，研究区同时落在好几个 burst 里

这一步**不需要 sardem**。如果暂时不想下载，也可以以后用生成的 WKT 文件自己下载：
```bash
sardem --wkt-file DEM/dem_extent.wkt --data-source COP -o DEM/dem.tif
```

### 2. 下载 DEM
确认范围没有问题后，加上 `--download`：
```bash
python s1_roi_burst_dem_prepare.py --bbox -119.75 35.95 -119.45 36.20 --path 144 --download
```
如果当前环境里没有 sardem，脚本会**在开始计算之前就提示安装并退出**，不会算到一半才报错：
![缺少 sardem 时的提示](./step2-1.png)

按提示装好 sardem 和 gdal 后再运行，就会调用 sardem 下载哥白尼 30 m DEM。sardem 会把高程从 EGM2008 大地水准面高转成 **WGS84 椭球高**，这正是 isce3 / COMPASS 需要的。这个范围的 DEM 有 5279 × 4181 个像元，用了大约 18 秒：
![下载 DEM](./step2-2.png)

下载完成后，范围图换成 **DEM 底图**（地形阴影 + 高程配色），黄色虚线是 DEM 的实际范围：
![DEM 底图范围图](./step2-2_coverage.png)

可以看到，研究区位于西边平坦的中央谷地，东边是内华达山脉的山麓，4 个 burst 都完整地落在 DEM 范围以内。

最后 `DEM` 文件夹里有三个文件：DEM 本身（约 88 MB）、WKT 文件和范围图：
![输出文件](./DEM_folder_result.png)

### 3. 接下来
生成 COMPASS 配置时，DEM 和 burst 数据库都直接用这里的输出：
```bash
s1_geocode_stack.py -s RAW -d DEM/dem.tif -w CSLC --bbox -119.75 35.95 -119.45 36.20 \
    -dx 5 -dy 10 --common-bursts-only --burst-db-file ~/opera_aux/opera-burst-bbox-only.sqlite3
```
COMPASS 处理时**必须用本地的 burst 数据库文件**，正好用这个脚本下载好的那一份。

> **注意**
> - **可能多出一个相邻 burst**：脚本用数据库里的 burst 外框判断是否和研究区重叠，而外框比 burst 实际覆盖的范围大。本例列出了 4 个 burst，COMPASS 实际只处理了 308014、308015、308016 三个。多出来的这个只会让 DEM 稍大一点，**不会不够**
> - **升轨跨赤道的情况**：ESA 的 burst ID 从升交点（升轨经过赤道的地方）开始计一条轨道，而 ASF 和文件名里的轨道号是按整景算的。升轨数据如果跨过赤道，同一景里的 burst 会分属相邻两条轨道（例如 `t143_...` 和 `t144_...`）。脚本会自动把前后相邻的轨道也查一遍，一并覆盖，终端里也会提示
> - **余量**：默认 0.1°（约 10 km），是经验值。处理 CSLC 后，如果日志里还出现 `limit may be insufficient`，就把 `--margin` 加大后重新下载

## 脚本下载网址链接
目前脚本已经上传到 github，大家可以自行下载使用：
- [https://github.com/csuhqf/s1_roi_burst_dem_prepare](https://github.com/csuhqf/s1_roi_burst_dem_prepare)

上一篇的 SLC 搜索下载脚本：
- [https://github.com/csuhqf/s1_search](https://github.com/csuhqf/s1_search)

## 结语
- **脚本功能**：输入研究区范围和轨道号，自动找出涉及的 burst，生成刚好覆盖这些 burst 的 DEM 范围，可选下载 DEM，并绘制范围图
- **脚本优势**：DEM 范围按 burst 来定，**一次下载就够用**，不用下了小的再补大的；不下载 DEM 时不依赖 sardem，下载 SLC 之前就能先规划好；burst 数据库自动下载、自动校验，升轨跨赤道的情况也自动处理
- **脚本不足**：burst 是按数据库外框判断的，可能多出一个相邻 burst，DEM 会稍大一点；余量 0.1° 是经验值，还没有确定 COMPASS 最少需要多少；目前只针对哨兵一号 IW 模式

## 作者声明
- **作者**：何奇峰，中南大学
- **邮箱**：csuhqf@gmail.com
- **主页**：[https://csuhqf.github.io/](https://csuhqf.github.io/)
- **日期**：2026-12-15
- 本文脚本由作者与 Claude（Anthropic）合作完成。
