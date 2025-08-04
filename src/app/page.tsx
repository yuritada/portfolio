'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { useTypewriter } from '@/hooks/useTypewriter';
import WorkCard from '@/components/WorkCard';
import { WorkCardProps } from '@/types';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const typewriterText = useTypewriter({
    words: ['野球投球のファウル確率予測', '方言SNSプラットフォーム', 'AI音声認識システム', 'データ可視化ダッシュボード'],
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });

  // サンプルの代表作データ
  const featuredWorks: WorkCardProps[] = [
    {
      slug: 'baseball-foul-prediction',
      title: '野球投球のファウル確率予測',
      summary: '機械学習を用いて野球の投球がファウルになる確率を予測するシステム',
      imageUrl: '',
      technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'scikit-learn'],
      githubUrl: 'https://github.com',
      serviceUrl: 'https://example.com'
    },
    {
      slug: 'dialect-sns',
      title: '方言SNS',
      summary: '各地の方言を共有し学習できるソーシャルネットワークプラットフォーム',
      imageUrl: '',
      technologies: ['Next.js', 'TypeScript', 'Supabase', 'TailwindCSS'],
      githubUrl: 'https://github.com'
    }
  ];

  // サンプルのブログ記事データ
  const latestBlogs = [
    {
      id: '1',
      title: 'Next.js 14でのパフォーマンス最適化',
      summary: 'App Routerを使った高速なWebアプリケーションの構築方法',
      publishedDate: '2024-08-01',
      tags: ['Next.js', 'Performance']
    },
    {
      id: '2',
      title: 'Python機械学習プロジェクトの始め方',
      summary: 'データサイエンスプロジェクトの環境構築から実装まで',
      publishedDate: '2024-07-28',
      tags: ['Python', 'Machine Learning']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        ref={heroRef}
        className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden"
      >
        <motion.div 
          style={{ y, opacity }}
          className="max-w-4xl mx-auto px-4 text-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="text-primary min-h-[1.2em] inline-block">
                  {typewriterText}
                  <span className="animate-pulse">|</span>
                </span>
              </motion.h1>
              <motion.h2 
                className="text-xl md:text-2xl text-gray-300 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Data Science × Web Development
              </motion.h2>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/works"
                className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-200 transform hover:scale-105"
              >
                作品を見る
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200 transform hover:scale-105"
              >
                お問い合わせ
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Background particles effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
      </motion.section>

      {/* About Me Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 relative">
              <div className="w-24 h-24 bg-primary/30 rounded-full flex items-center justify-center">
                <span className="text-4xl">👋</span>
              </div>
              <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              田中太郎
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              データサイエンスとWeb開発の架け橋となるフルスタックエンジニア。
              <br />
              技術を通じて新しい価値を創造し、社会課題の解決に貢献します。
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <a href="https://github.com" className="text-gray-400 hover:text-primary transition-colors duration-200">
                GitHub
              </a>
              <a href="https://twitter.com" className="text-gray-400 hover:text-primary transition-colors duration-200">
                X (Twitter)
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              代表作
            </h2>
            <p className="text-lg text-gray-400">
              技術と創造性を融合させた作品をご紹介します
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredWorks.map((work, index) => (
              <motion.div
                key={work.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <WorkCard {...work} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/works"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200"
            >
              すべての作品を見る
              <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest Blog Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              最近の学び
            </h2>
            <p className="text-lg text-gray-400">
              技術探求の軌跡と学びを共有します
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {latestBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex flex-wrap gap-2 mb-3">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 hover:text-primary transition-colors duration-200">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {blog.summary}
                </p>
                <p className="text-gray-500 text-xs">
                  {blog.publishedDate}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200"
            >
              すべての記事を見る
              <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
