import { useState } from 'react'
import { motion } from 'framer-motion'
import InternshipCard from './components/InternshipCard'
import LoadingSpinner from './components/LoadingSpinner'
import { fetchInternshipsFromGemini, getMockInternships } from './utils/geminiApi'
import { fetchFromFreeJobAPIs } from './utils/realTimeJobApi'
import './App.css'

function App() {
  const [internships, setInternships] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchInternships = async () => {
    setLoading(true)
    setError('')
    
    try {
      console.log('🔍 Searching for real-time internships...')
      
      // Try to fetch from real-time job APIs first
      let internshipData = []
      
      try {
        internshipData = await fetchFromFreeJobAPIs()
        console.log('✅ Found real-time internships:', internshipData.length)
      } catch (apiError) {
        console.warn('❌ Real-time APIs failed:', apiError)
        
        // Fallback to Gemini API
        try {
          internshipData = await fetchInternshipsFromGemini()
          console.log('✅ Gemini API provided:', internshipData.length, 'internships')
        } catch (geminiError) {
          console.warn('❌ Gemini API also failed:', geminiError)
        }
      }
      
      // If all APIs fail, use enhanced mock data
      if (!internshipData || internshipData.length === 0) {
        console.warn('🔄 Using mock data as fallback')
        internshipData = getMockInternships()
      }
      
      setInternships(internshipData)
    } catch (err) {
      setError('Failed to fetch internships. Please try again later.')
      console.error('Error fetching internships:', err)
      
      // Show mock data even on error
      const mockData = getMockInternships()
      setInternships(mockData)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            InternFinder
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Latest Remote Tech Internships
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto">
            Discover the most recent remote and hybrid internship opportunities from top tech companies. 
            Perfect for Computer Science students graduating in 2027.
          </p>
          <button
            onClick={fetchInternships}
            disabled={loading}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? 'Fetching...' : 'Fetch Internships'}
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner />
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-900/50 border border-red-500 text-red-200 px-6 py-4 rounded-lg mb-8 text-center"
          >
            {error}
          </motion.div>
        )}

        {/* Internships Grid */}
        {internships.length > 0 && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {internships.map((internship, index) => (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <InternshipCard internship={internship} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {internships.length === 0 && !loading && !error && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">
              Click "Fetch Internships" to discover the latest opportunities!
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2025 InternFinder. Helping students find their dream internships.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
