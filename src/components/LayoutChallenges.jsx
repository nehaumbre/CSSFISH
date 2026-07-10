import { useState, useEffect } from 'react'
import { Trophy, HelpCircle, CheckCircle, ArrowRight, RefreshCw, Layout, Grid } from 'lucide-react'

const LEVELS = [
  {
    id: 1,
    title: 'Perfect Centering (Flexbox)',
    description: 'Perfectly center the target box inside the container both horizontally and vertically using Flexbox properties.',
    mode: 'flexbox',
    instructions: 'Set justify-content to "center" and align-items to "center".',
    target: {
      container: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 0 },
      itemsCount: 1,
      items: [{ id: 1, label: 'Target 🎯', props: {} }]
    },
    initialPlayer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      gap: 0
    },
    validate: (state) => {
      return state.justifyContent === 'center' && state.alignItems === 'center'
    }
  },
  {
    id: 2,
    title: 'Responsive Navbar Spacing (Flexbox)',
    description: 'Build a standard navigation layout where the logo is on the left, links are centered, and the action button is on the far right.',
    mode: 'flexbox',
    instructions: 'Align items to "center" and distribute them using justify-content: "space-between".',
    target: {
      container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 16 },
      itemsCount: 3,
      items: [
        { id: 1, label: 'Logo 🏢', props: {} },
        { id: 2, label: 'Links 🔗', props: {} },
        { id: 3, label: 'Button 🔑', props: {} }
      ]
    },
    initialPlayer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'stretch',
      gap: 16
    },
    validate: (state) => {
      return state.justifyContent === 'space-between' && state.alignItems === 'center'
    }
  },
  {
    id: 3,
    title: 'Fixed Sidebar Grid (CSS Grid)',
    description: 'Construct a grid layout with a sidebar that is fixed to 200px, and a main content area that expands to fill all remaining space.',
    mode: 'grid',
    instructions: 'Change the grid-template-columns input value to "200px 1fr".',
    target: {
      container: { customColumns: '200px 1fr', customRows: 'auto', gap: 12 },
      itemsCount: 2,
      items: [
        { id: 1, label: 'Sidebar 📁', props: { gridColumn: '1 / 2' } },
        { id: 2, label: 'Main Content 📝', props: { gridColumn: '2 / 3' } }
      ]
    },
    initialPlayer: {
      customColumns: '1fr 1fr',
      customRows: 'auto',
      gap: 12
    },
    validate: (state) => {
      const cleanCols = state.customColumns.replace(/\s+/g, '').toLowerCase()
      return cleanCols === '200px1fr'
    }
  },
  {
    id: 4,
    title: 'Holy Grail Structure (CSS Grid)',
    description: 'Position items to form a Holy Grail web layout. Make Box 1 (Header) span full columns, and Box 5 (Footer) span full columns.',
    mode: 'grid',
    instructions: 'Select Box 1 and set its grid-column-end to "-1". Select Box 5 and set its grid-column-end to "-1".',
    target: {
      container: { customColumns: '150px 1fr 150px', customRows: '60px 1fr 60px', gap: 12 },
      itemsCount: 5,
      items: [
        { id: 1, label: 'Header 👑', props: { gridColumn: '1 / -1' } },
        { id: 2, label: 'Sidebar Left 📁', props: {} },
        { id: 3, label: 'Main Body 📝', props: {} },
        { id: 4, label: 'Sidebar Right 📁', props: {} },
        { id: 5, label: 'Footer 👣', props: { gridColumn: '1 / -1' } }
      ]
    },
    initialPlayer: {
      customColumns: '150px 1fr 150px',
      customRows: '60px 1fr 60px',
      gap: 12,
      // Initial items state
      items: [
        { id: 1, label: 'Header 👑', props: { colStart: 'auto', colEnd: 'auto' } },
        { id: 2, label: 'Sidebar Left 📁', props: { colStart: 'auto', colEnd: 'auto' } },
        { id: 3, label: 'Main Body 📝', props: { colStart: 'auto', colEnd: 'auto' } },
        { id: 4, label: 'Sidebar Right 📁', props: { colStart: 'auto', colEnd: 'auto' } },
        { id: 5, label: 'Footer 👣', props: { colStart: 'auto', colEnd: 'auto' } }
      ]
    },
    validate: (state, items) => {
      // Find item 1 and item 5
      const item1 = items.find(i => i.id === 1)
      const item5 = items.find(i => i.id === 5)
      
      const checkItem1 = item1 && (
        (item1.props.colStart === '1' && item1.props.colEnd === '-1') || 
        (item1.props.colStart === 'span 3' || item1.props.colEnd === 'span 3')
      )
      const checkItem5 = item5 && (
        (item5.props.colStart === '1' && item5.props.colEnd === '-1') || 
        (item5.props.colStart === 'span 3' || item5.props.colEnd === 'span 3')
      )
      return !!(checkItem1 && checkItem5)
    }
  }
]

export default function LayoutChallenges() {
  const [activeLevelIndex, setActiveLevelIndex] = useState(0)
  const [completedLevels, setCompletedLevels] = useState([])
  const [success, setSuccess] = useState(false)

  const currentLevel = LEVELS[activeLevelIndex]

  // Player Flexbox State
  const [playerFlexDirection, setPlayerFlexDirection] = useState('row')
  const [playerJustifyContent, setPlayerJustifyContent] = useState('flex-start')
  const [playerAlignItems, setPlayerAlignItems] = useState('flex-start')

  // Player Grid State
  const [playerGridColumns, setPlayerGridColumns] = useState('1fr 1fr')
  const [playerGridItems, setPlayerGridItems] = useState([])
  const [selectedGridItemIndex, setSelectedGridItemIndex] = useState(null)

  // Reset current level values
  const initLevel = () => {
    setSuccess(false)
    setSelectedItemIndex(null)
    setSelectedGridItemIndex(null)
    
    if (currentLevel.mode === 'flexbox') {
      setPlayerFlexDirection(currentLevel.initialPlayer.flexDirection)
      setPlayerJustifyContent(currentLevel.initialPlayer.justifyContent)
      setPlayerAlignItems(currentLevel.initialPlayer.alignItems)
    } else {
      setPlayerGridColumns(currentLevel.initialPlayer.customColumns)
      if (currentLevel.initialPlayer.items) {
        setPlayerGridItems(currentLevel.initialPlayer.items.map(item => ({
          ...item,
          props: { ...item.props }
        })))
      } else {
        setPlayerGridItems(
          Array.from({ length: currentLevel.target.itemsCount }, (_, i) => ({
            id: i + 1,
            label: currentLevel.target.items[i]?.label || `Box ${i + 1}`,
            props: { colStart: 'auto', colEnd: 'auto' }
          }))
        )
      }
    }
  }

  // Selected item index for Grid controls
  const [selectedItemIndex, setSelectedItemIndex] = useState(null)

  useEffect(() => {
    initLevel()
  }, [activeLevelIndex])

  // Run validation
  useEffect(() => {
    let isValid = false
    if (currentLevel.mode === 'flexbox') {
      isValid = currentLevel.validate({
        justifyContent: playerJustifyContent,
        alignItems: playerAlignItems
      })
    } else {
      isValid = currentLevel.validate({
        customColumns: playerGridColumns
      }, playerGridItems)
    }

    if (isValid) {
      setSuccess(true)
      if (!completedLevels.includes(currentLevel.id)) {
        setCompletedLevels([...completedLevels, currentLevel.id])
      }
    }
  }, [playerJustifyContent, playerAlignItems, playerGridColumns, playerGridItems])

  const nextLevel = () => {
    if (activeLevelIndex < LEVELS.length - 1) {
      setActiveLevelIndex(activeLevelIndex + 1)
    }
  }

  const updateGridItemProperty = (prop, val) => {
    if (selectedGridItemIndex === null) return
    const updated = [...playerGridItems]
    updated[selectedGridItemIndex].props[prop] = val
    setPlayerGridItems(updated)
  }

  return (
    <div className="challenge-grid">
      {/* Sidebar Controls & Level Selector */}
      <aside className="glass-card flex-focus challenge-card">
        <div className="card-header">
          <h2>
            <Trophy size={18} style={{ color: 'var(--accent)' }} />
            Layout Challenges
          </h2>
          <div className="challenge-stats">
            <span className="stat-pill">
              {completedLevels.length} / {LEVELS.length} Done
            </span>
          </div>
        </div>

        <div className="card-body" style={{ gap: '1rem' }}>
          {/* Level List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {LEVELS.map((lvl, index) => {
              const isCompleted = completedLevels.includes(lvl.id)
              const isActive = index === activeLevelIndex
              return (
                <button
                  key={lvl.id}
                  className={`challenge-level-btn ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                  onClick={() => setActiveLevelIndex(index)}
                >
                  <div className="challenge-meta">
                    <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>LVL {lvl.id}</span>
                    <span style={{ fontSize: '0.85rem' }}>{lvl.title}</span>
                  </div>
                  {isCompleted && <CheckCircle size={16} style={{ color: '#10b981' }} />}
                </button>
              )
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Goal Description:</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{currentLevel.description}</p>
          </div>

          <div style={{ background: 'rgba(244, 63, 94, 0.05)', border: '1px dashed rgba(244, 63, 94, 0.2)', padding: '0.75rem', borderRadius: '8px' }}>
            <h3 style={{ fontSize: '0.85rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
              <HelpCircle size={14} /> Teacher / Student Clue:
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{currentLevel.instructions}</p>
          </div>

          {/* Interactive Input Adjuster */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Your Play Area Controls:</h3>
            
            {currentLevel.mode === 'flexbox' ? (
              <>
                <div className="control-group">
                  <span className="control-label">justify-content</span>
                  <select 
                    className="select-input" 
                    value={playerJustifyContent}
                    onChange={(e) => setPlayerJustifyContent(e.target.value)}
                  >
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                    <option value="space-between">space-between</option>
                    <option value="space-around">space-around</option>
                  </select>
                </div>

                <div className="control-group">
                  <span className="control-label">align-items</span>
                  <select 
                    className="select-input" 
                    value={playerAlignItems}
                    onChange={(e) => setPlayerAlignItems(e.target.value)}
                  >
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                    <option value="stretch">stretch</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                {activeLevelIndex === 2 ? (
                  /* Custom Grid Columns input (sidebar challenge) */
                  <div className="control-group">
                    <span className="control-label">grid-template-columns</span>
                    <input 
                      type="text" 
                      className="select-input"
                      style={{ fontFamily: 'var(--font-mono)' }}
                      value={playerGridColumns}
                      onChange={(e) => setPlayerGridColumns(e.target.value)}
                      placeholder="e.g. 1fr 1fr"
                    />
                  </div>
                ) : (
                  /* Custom item coordinates (holy grail challenge) */
                  <>
                    {selectedGridItemIndex === null ? (
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0.5rem 0' }}>
                        Click on Box 1 or Box 5 inside the player canvas to open properties.
                      </p>
                    ) : (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '0.3rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--grid-primary)' }}>
                            Editing Box {playerGridItems[selectedGridItemIndex].id}
                          </span>
                          <button className="btn-secondary" style={{ padding: '0.1rem 0.3rem', fontSize: '0.65rem' }} onClick={() => setSelectedGridItemIndex(null)}>
                            Close
                          </button>
                        </div>

                        <div className="control-group">
                          <span className="control-label">grid-column-start</span>
                          <select 
                            className="select-input"
                            value={playerGridItems[selectedGridItemIndex].props.colStart || 'auto'}
                            onChange={(e) => updateGridItemProperty('colStart', e.target.value)}
                          >
                            <option value="auto">auto</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="span 3">span 3</option>
                          </select>
                        </div>

                        <div className="control-group">
                          <span className="control-label">grid-column-end</span>
                          <select 
                            className="select-input"
                            value={playerGridItems[selectedGridItemIndex].props.colEnd || 'auto'}
                            onChange={(e) => updateGridItemProperty('colEnd', e.target.value)}
                          >
                            <option value="auto">auto</option>
                            <option value="-1">-1 (Full columns width)</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="span 3">span 3</option>
                          </select>
                        </div>
                      </>
                    )}
                  </>
                )}
              </>
            )}

            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', marginTop: '0.5rem' }} onClick={initLevel}>
              <RefreshCw size={14} /> Reset Level Progress
            </button>
          </div>
        </div>
      </aside>

      {/* Main visual comparison canvases */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Ghost target container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span>
            TARGET LAYOUT (GHOST OVERVIEW)
          </div>
          <div className="ghost-canvas-container">
            <div className="ghost-target-container">
              {currentLevel.mode === 'flexbox' ? (
                <div className="ghost-sandbox" style={{ display: 'flex', ...currentLevel.target.container }}>
                  {currentLevel.target.items.map(item => (
                    <div key={item.id} className="ghost-item" style={{ minWidth: '80px', height: '60px', padding: '0 1rem' }}>
                      {item.label}
                    </div>
                  ))}
                </div>
              ) : (
                <div 
                  className="ghost-sandbox" 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: currentLevel.target.container.customColumns, 
                    gridTemplateRows: currentLevel.target.container.customRows,
                    gap: `${currentLevel.target.container.gap}px`
                  }}
                >
                  {currentLevel.target.items.map(item => (
                    <div 
                      key={item.id} 
                      className="ghost-item" 
                      style={{ 
                        gridColumn: item.props.gridColumn, 
                        gridRow: item.props.gridRow, 
                        minHeight: '40px' 
                      }}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Player dynamic sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: '#10b981' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
            YOUR LIVE PLAYGROUND CANVAS
          </div>
          <div className="ghost-canvas-container" style={{ borderColor: success ? '#10b981' : 'var(--border-color)' }}>
            <div className="player-container">
              {currentLevel.mode === 'flexbox' ? (
                <div 
                  className="player-sandbox" 
                  style={{ 
                    display: 'flex', 
                    flexDirection: playerFlexDirection,
                    justifyContent: playerJustifyContent,
                    alignItems: playerAlignItems,
                    gap: `${currentLevel.target.container.gap}px` 
                  }}
                >
                  {currentLevel.target.items.map((item, idx) => (
                    <div key={item.id} className="player-item" style={{ minWidth: '80px', height: '60px', padding: '0 1rem' }}>
                      {item.label}
                    </div>
                  ))}
                </div>
              ) : (
                <div 
                  className="player-sandbox" 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: playerGridColumns, 
                    gridTemplateRows: currentLevel.target.container.customRows,
                    gap: `${currentLevel.target.container.gap}px`
                  }}
                >
                  {playerGridItems.map((item, idx) => {
                    const isSelected = selectedGridItemIndex === idx
                    const itemStyle = {
                      gridColumn: item.props.colStart !== 'auto' && item.props.colEnd !== 'auto'
                        ? `${item.props.colStart} / ${item.props.colEnd}`
                        : item.props.colStart !== 'auto' ? item.props.colStart : (item.props.colEnd !== 'auto' ? `span ${item.props.colEnd}` : undefined)
                    }

                    return (
                      <div 
                        key={item.id} 
                        className="player-item" 
                        style={{ 
                          ...itemStyle,
                          minHeight: '40px',
                          cursor: activeLevelIndex === 3 ? 'pointer' : 'default',
                          borderWidth: isSelected ? '3px' : '2px',
                          borderColor: isSelected ? 'var(--grid-primary)' : '#10b981',
                          boxShadow: isSelected ? '0 0 15px rgba(139,92,246,0.3)' : undefined
                        }}
                        onClick={() => {
                          if (activeLevelIndex === 3) {
                            setSelectedGridItemIndex(idx)
                          }
                        }}
                      >
                        {item.label}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Win Alert */}
        {success && (
          <div className="success-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} />
              <span style={{ fontWeight: 600 }}>Challenge Met! You successfully aligned the templates!</span>
            </div>
            {activeLevelIndex < LEVELS.length - 1 ? (
              <button className="btn-success" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} onClick={nextLevel}>
                Next Challenge <ArrowRight size={14} />
              </button>
            ) : (
              <span style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                🎉 Master of Layouts Title Earned!
              </span>
            )}
          </div>
        )}

      </section>
    </div>
  )
}
