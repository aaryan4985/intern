import { useState } from 'react'
import { motion } from 'framer-motion'

const InternshipCard = ({ internship }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const toggleDescription = () => {
    setIsExpanded(!isExpanded)
  }

  const truncateDescription = (text, lines = 3) => {
    const words = text.split(' ')
    const wordsPerLine = 15 // Approximate words per line
    const maxWords = lines * wordsPerLine
    
    if (words.length <= maxWords) return text
    return words.slice(0, maxWords).join(' ') + '...'
  }

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-blue-500 transition-all duration-300"
    >
      {/* Company Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold text-white">{internship.company}</h3>
        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          Remote
        </span>
      </div>

      {/* Job Title */}
      <h4 className="text-xl text-blue-400 font-semibold mb-3">{internship.title}</h4>

      {/* Key Info Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <span className="text-gray-400">📍 Location:</span>
          <p className="text-white font-medium">{internship.location}</p>
        </div>
        <div>
          <span className="text-gray-400">📅 Deadline:</span>
          <p className="text-white font-medium">{internship.deadline}</p>
        </div>
        <div>
          <span className="text-gray-400">⏳ Duration:</span>
          <p className="text-white font-medium">{internship.duration}</p>
        </div>
        <div>
          <span className="text-gray-400">💰 Stipend:</span>
          <p className="text-green-400 font-medium">{internship.stipend}</p>
        </div>
      </div>

      {/* Eligibility */}
      <div className="mb-4">
        <span className="text-gray-400 text-sm">🧑‍🎓 Eligibility:</span>
        <p className="text-white text-sm">{internship.eligibility}</p>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <span className="text-gray-400 text-sm">🧠 Required Skills:</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {(internship.tags || internship.skills || []).map((skill, index) => {
            // Handle both array and string formats
            const skillText = typeof skill === 'string' ? skill : skill.toString();
            return (
              <span 
                key={index}
                className="bg-purple-600 text-white px-2 py-1 rounded text-xs"
              >
                {skillText}
              </span>
            );
          })}
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <span className="text-gray-400 text-sm">📝 Description:</span>
        <p className="text-gray-300 text-sm mt-1 leading-relaxed">
          {isExpanded ? internship.description : truncateDescription(internship.description)}
        </p>
        {internship.description.split(' ').length > 45 && (
          <button
            onClick={toggleDescription}
            className="text-blue-400 hover:text-blue-300 text-sm mt-2 transition-colors"
          >
            {isExpanded ? 'Read Less' : 'Read More'}
          </button>
        )}
      </div>

      {/* Apply Button */}
      <a
        href={internship.applyLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
      >
        🡥 Apply Now
      </a>

      {/* Website Info */}
      <p className="text-gray-500 text-xs mt-3 text-center">
        🌐 Posted on: {internship.website}
      </p>
    </motion.div>
  )
}

export default InternshipCard
