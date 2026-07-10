import { useState } from 'react'
import FlexboxPlayground from './components/FlexboxPlayground'
import GridPlayground from './components/GridPlayground'
import LayoutChallenges from './components/LayoutChallenges'
import { Layout, Grid, Trophy } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('flexbox') // flexbox | grid | challenges

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">🐟</div>
          <div className="logo-title">
            <h1>CSSFish</h1>
            <div className="logo-subtitle">Interactive Flexbox & CSS Grid Guide</div>
          </div>
        </div>

        <nav className="tab-navigation">
          <button
            className={`tab-btn flex-mode ${activeTab === 'flexbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('flexbox')}
          >
            <Layout size={18} />
            Flexbox Playground
          </button>
          <button
            className={`tab-btn grid-mode ${activeTab === 'grid' ? 'active' : ''}`}
            onClick={() => setActiveTab('grid')}
          >
            <Grid size={18} />
            CSS Grid Playground
          </button>
          <button
            className={`tab-btn challenge-mode ${activeTab === 'challenges' ? 'active' : ''}`}
            onClick={() => setActiveTab('challenges')}
          >
            <Trophy size={18} />
            Layout Challenges
          </button>
        </nav>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {activeTab === 'flexbox' && <FlexboxPlayground />}
        {activeTab === 'grid' && <GridPlayground />}
        {activeTab === 'challenges' && <LayoutChallenges />}
      </main>

      <footer style={{ 
        marginTop: '2rem', 
        paddingTop: '1.5rem', 
        borderTop: '1px solid var(--border-color)', 
        textAlign: 'center', 
        fontSize: '0.8rem', 
        color: 'var(--text-muted)' 
      }}>
        <p>CSSFish • Built for interactive classroom demonstrations. Select any element to edit its properties.</p>
      </footer>
    </div>
  )
}

export default App
