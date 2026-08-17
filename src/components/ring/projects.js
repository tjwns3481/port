// Ring order, not filename order. Art is dealt straight down this list, so
// entry n sits one slot along from n-1 and the column can count as the
// carousel turns. Reordering these rows moves the ring, the column and the
// numbering together.
//
// Content is SeoJun Kim (김서준) work as shown on roomy.page.

export const PROJECTS = [
  {
    file: "megastudy.webp",
    name: "메가스터디교육",
    type: "정규직 · 프론트엔드",
    year: "2026",
  },
  {
    file: "ai-publishing.webp",
    name: "AI 퍼블리싱 자동화",
    type: "사내 도구",
    year: "2026",
  },
  {
    file: "roomy.webp",
    name: "Roomy",
    type: "프로덕트",
    year: "2026",
    href: "https://github.com/tjwns3481/stay-guide",
  },
  {
    file: "bucketstore.webp",
    name: "버킷스토어",
    type: "프리랜스 · 퍼블리셔",
    year: "2025",
  },
  {
    file: "lotte.webp",
    name: "롯데백화점 앱",
    type: "정규직 · 프론트엔드",
    year: "2022",
  },
  {
    file: "public-collab.webp",
    name: "공공 협업 시스템",
    type: "웹",
    year: "2024",
  },
  {
    file: "ai-science.webp",
    name: "AI 과학영상 자동화",
    type: "모션",
    year: "2025",
  },
  {
    file: "harbor.webp",
    name: "하버그림",
    type: "브랜딩",
    year: "2024",
  },
  {
    file: "taylors.webp",
    name: "Taylor's University",
    type: "학력 · 학사",
    year: "2020",
    href: "https://university.taylors.edu.my",
  },
];

export const IMAGE_FILES = PROJECTS.map((p) => p.file);
