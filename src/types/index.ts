// 制作物のデータ構造
export interface Work {
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
  technologies: string[];
  githubUrl: string;
  serviceUrl?: string; // デプロイしていない場合もあるためオプショナル
  contentHtml: string; // 詳細ページ用の本文
}

// ブログ記事のデータ構造
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  publishedDate: string;
  tags: string[];
  summary: string;
  contentHtml: string; // 詳細ページ用の本文
}

// WorkCardコンポーネント用のProps
export interface WorkCardProps {
  slug: string; // 詳細ページのURL
  title: string; // 正式名称 (例: "野球投球のファウル確率予測")
  summary: string; // 一言での説明
  imageUrl: string; // サムネイル画像のURL
  technologies: string[]; // 使用技術の配列 (例: ["React", "FastAPI"])
  githubUrl?: string;
  serviceUrl?: string;
}

// お問い合わせフォーム用の型
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  recaptchaToken?: string;
}

export type ContactFormStatus = 'idle' | 'sending' | 'success' | 'error';