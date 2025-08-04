'use client';

import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiLayers, FiTool } from 'react-icons/fi';

export default function Skills() {
  const skillCategories = [
    {
      icon: <FiCode size={24} />,
      title: 'Frontend',
      color: 'blue',
      skills: [
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Vue.js', level: 75 }
      ]
    },
    {
      icon: <FiDatabase size={24} />,
      title: 'Backend',
      color: 'green',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'PHP', level: 70 },
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'MongoDB', level: 70 }
      ]
    },
    {
      icon: <FiLayers size={24} />,
      title: 'Design',
      color: 'purple',
      skills: [
        { name: 'Figma', level: 85 },
        { name: 'Adobe XD', level: 80 },
        { name: 'Photoshop', level: 75 },
        { name: 'Illustrator', level: 70 },
        { name: 'UI/UX Design', level: 85 },
        { name: 'Responsive Design', level: 90 }
      ]
    },
    {
      icon: <FiTool size={24} />,
      title: 'Tools',
      color: 'orange',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Vercel', level: 85 },
        { name: 'VS Code', level: 95 },
        { name: 'Webpack', level: 70 }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500 border-blue-200 text-blue-600',
      green: 'bg-green-500 border-green-200 text-green-600',
      purple: 'bg-purple-500 border-purple-200 text-purple-600',
      orange: 'bg-orange-500 border-orange-200 text-orange-600'
    };
    return colors[color as keyof typeof colors];
  };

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
            Skills
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            継続的な学習と実践を通じて習得した技術スキルと経験をご紹介します。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              className="bg-card rounded-lg border border-gray-800 p-6"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full border-2 ${getColorClasses(category.color)} bg-opacity-10`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-white ml-4">
                  {category.title}
                </h2>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-white">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full ${getColorClasses(category.color).split(' ')[0]}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-8">
            Learning Philosophy
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
              <h3 className="text-xl font-semibold text-primary mb-3">
                継続的学習
              </h3>
              <p className="text-gray-300">
                技術の進歩に合わせて、常に新しいスキルを学び続けることを重視しています。
              </p>
            </div>
            <div className="p-6 bg-green-500/10 rounded-lg border border-green-500/20">
              <h3 className="text-xl font-semibold text-green-400 mb-3">
                実践重視
              </h3>
              <p className="text-gray-300">
                理論だけでなく、実際のプロジェクトを通じて実践的なスキルを身につけています。
              </p>
            </div>
            <div className="p-6 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <h3 className="text-xl font-semibold text-purple-400 mb-3">
                品質向上
              </h3>
              <p className="text-gray-300">
                コードの品質とユーザビリティの向上を常に意識した開発を心がけています。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}