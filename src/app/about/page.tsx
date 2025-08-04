'use client';

import { motion } from 'framer-motion';

export default function About() {
  const timeline = [
    {
      year: '2020',
      title: 'プログラミング学習開始',
      description: 'HTML, CSS, JavaScriptの基礎を学習し、Web開発の世界に足を踏み入れる'
    },
    {
      year: '2021',
      title: 'フロントエンド技術習得',
      description: 'React, Next.js, TypeScriptを習得し、モダンなフロントエンド開発スキルを身につける'
    },
    {
      year: '2022',
      title: 'フルスタック開発者へ',
      description: 'Node.js, Python, データベース設計を学び、フルスタック開発者として成長'
    },
    {
      year: '2023',
      title: '実務経験開始',
      description: 'Web制作会社でフリーランスとして活動開始、複数のプロジェクトに参画'
    },
    {
      year: '2024',
      title: '現在',
      description: 'フルスタックデベロッパーとして、企業のWebサイトやアプリケーション開発に従事'
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Me
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            技術への情熱と創造性を持って、ユーザーにとって価値あるデジタル体験を創り出すことを使命としています。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Profile</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-white">名前</h3>
                <p className="text-gray-400">田中太郎</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">職業</h3>
                <p className="text-gray-400">フルスタックWebデベロッパー</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">所在地</h3>
                <p className="text-gray-400">東京都</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">経験年数</h3>
                <p className="text-gray-400">4年</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Philosophy</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              「技術は人のためにある」という信念のもと、ユーザーファーストの開発を心がけています。
              美しいデザインと確実な機能性を両立させ、使う人に喜びと価値を提供することを目指しています。
            </p>
            <p className="text-gray-400 leading-relaxed">
              常に新しい技術にアンテナを張り、学び続ける姿勢を大切にしながら、
              クライアントのビジネス目標達成に貢献できるソリューションを提供しています。
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Timeline</h2>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                className="flex flex-col md:flex-row md:items-center gap-4 pb-8 border-b border-gray-800 last:border-b-0"
              >
                <div className="md:w-20 flex-shrink-0">
                  <div className="text-lg font-bold text-primary bg-primary/20 px-3 py-1 rounded-full text-center">
                    {item.year}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}