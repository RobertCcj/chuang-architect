export type ProjectCategory = 'residential' | 'commercial' | 'renovation' | 'landscape';

export interface ProjectDetails {
  location: string;    // 項目地點
  year: string;        // 完工年份
  area: string;        // 基地面積/延床坪數
  structure: string;   // 結構工法 (e.g., 木造, RC造)
  concept: string;     // 設計核心概念
}

export interface Project {
  id: string;
  title: string;       // 專案名稱
  jpTitle?: string;    // 日文副標 (營造日系氛圍)
  category: ProjectCategory;
  description: string; // 簡短描述
  imageUrl: string;    // 主要展示圖
  images: string[];    // 額外細節圖
  featured: boolean;   // 是否首頁推薦
  details: ProjectDetails;
}

export interface ServiceStep {
  id: number;
  stepNumber: string;  // e.g. "01", "02"
  title: string;       // 流程名稱
  jpTitle: string;     // 日文流程名稱
  description: string; // 詳細描述
  points: string[];    // 包含要點
}

export interface PhilosophyItem {
  id: number;
  title: string;
  jpTitle: string;
  description: string;
  englishSub: string;
}

export interface ContactData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
}
