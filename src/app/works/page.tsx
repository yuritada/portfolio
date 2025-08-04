'use client';

import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Works() {
  const projects = [
    {
      id: 1,
      title: 'ECサイト構築',
      category: 'E-commerce',
      description: 'モダンなフレームワークを使用したレスポンシブECサイト。商品管理、決済機能、ユーザー管理を実装。',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'タスク管理アプリ',
      category: 'Web Application',
      description: 'チーム向けのタスク管理アプリケーション。リアルタイム同期、プロジェクト管理機能を搭載。',
      technologies: ['React', 'Firebase', 'Material-UI', 'Node.js'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'コーポレートサイト',
      category: 'Website',
      description: '企業のブランディングを重視したコーポレートサイト。CMSとして管理機能も実装。',
      technologies: ['WordPress', 'PHP', 'jQuery', 'SCSS'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'レストラン予約システム',
      category: 'Web Application',
      description: 'レストラン向けの予約管理システム。顧客管理、予約状況の可視化機能を提供。',
      technologies: ['Vue.js', 'Express.js', 'MongoDB', 'Socket.io'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'ポートフォリオサイト',
      category: 'Website',
      description: 'フリーランスデザイナー向けのポートフォリオサイト。作品ギャラリーとお問い合わせ機能。',
      technologies: ['Gatsby', 'GraphQL', 'Styled Components', 'Netlify'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 6,
      title: 'ブログプラットフォーム',
      category: 'Web Application',
      description: 'マークダウンエディター搭載のブログプラットフォーム。記事管理とコメント機能を実装。',
      technologies: ['Next.js', 'Prisma', 'TailwindCSS', 'Vercel'],
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ];

  const categories = ['All', 'E-commerce', 'Web Application', 'Website'];

  return (
    <div className="min-h-screen py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Works
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            これまでに手がけたプロジェクトの一部をご紹介します。
            各プロジェクトでは、最新の技術と最適なユーザーエクスペリエンスの提供を心がけています。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 bg-card text-gray-300 rounded-full hover:bg-primary hover:text-white border border-gray-800 hover:border-primary transition-colors duration-200"
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-8">
          {projects.filter(project => project.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className="bg-card rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300"
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <span className="text-gray-400 text-lg">Project Image</span>
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.demoUrl}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200"
                    >
                      <FiExternalLink size={16} />
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-primary hover:text-primary transition-colors duration-200"
                    >
                      <FiGithub size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Other Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.filter(project => !project.featured).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                className="bg-card rounded-lg overflow-hidden border border-gray-800 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-gray-400">Project Image</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.demoUrl}
                      className="flex items-center gap-1 px-3 py-1 bg-primary text-white text-sm rounded hover:bg-primary-dark transition-colors duration-200"
                    >
                      <FiExternalLink size={14} />
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center gap-1 px-3 py-1 border border-gray-600 text-gray-300 text-sm rounded hover:border-primary hover:text-primary transition-colors duration-200"
                    >
                      <FiGithub size={14} />
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}