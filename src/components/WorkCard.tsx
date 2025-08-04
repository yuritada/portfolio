'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { WorkCardProps } from '@/types';

const WorkCard = ({ 
  slug, 
  title, 
  summary, 
  imageUrl, 
  technologies,
  githubUrl,
  serviceUrl 
}: WorkCardProps) => {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        boxShadow: '0 20px 40px rgba(108, 99, 255, 0.3)'
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-card rounded-xl overflow-hidden border border-gray-800 hover:border-primary/50 transition-all duration-300"
    >
      <Link href={`/works/${slug}`} className="block">
        <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <span className="text-gray-400 text-sm">Project Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-3 hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {summary}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
      
      <div className="px-6 pb-6 flex gap-3">
        {serviceUrl && (
          <a
            href={serviceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-dark transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <FiExternalLink size={14} />
            Demo
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-gray-600 text-gray-300 text-sm rounded-lg hover:border-primary hover:text-primary transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <FiGithub size={14} />
            Code
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default WorkCard;