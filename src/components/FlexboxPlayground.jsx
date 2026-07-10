import { useState, useRef, useEffect } from 'react'
import { Info, Copy, Plus, Minus, Sliders, LayoutGrid, HelpCircle } from 'lucide-react'

const PROP_EXPLANATIONS = {
  'flex-direction': 'Establishes the main-axis, defining the direction flex items are placed in the container. Row is horizontal; Column is vertical.',
  'flex-wrap': 'Controls whether the flex container forces items into a single line, or allows them to wrap onto multiple lines if space runs out.',
  'justify-content': 'Defines the alignment along the main-axis. It distributes extra free space when items are either inflexible or flexible but have reached their max size.',
  'align-items': 'Defines the default behavior for how flex items are laid out along the cross-axis on the current line.',
  'align-content': 'Aligns a flex container\'s lines within the flex container when there is extra space in the cross-axis (only works with wrap active).',
  'gap': 'Sets the size of the gap (gutter) between flex items. It applies to spacing between rows and columns.',
  'flex-grow': 'Defines the ability for a flex item to grow if necessary. It accepts a unitless value that serves as a proportion.',
  'flex-shrink': 'Defines the ability for a flex item to shrink if necessary when container space is insufficient.',
  'flex-basis': 'Defines the default size of an element before the remaining space is distributed.',
  'align-self': 'Allows the default alignment (or the one specified by align-items) to be overridden for individual flex items.',
  'order': 'Controls the order in which items appear in the flex container. By default, all items have order: 0.'
}

const PRESETS = {
  navbar: {
    name: 'Navigation Bar',
    container: {
      flexDirection: 'row',
      flexWrap: 'nowrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      alignContent: 'stretch',
      gap: 16,
      width: 100,
      height: 70
    },
    itemsCount: 3,
    items: [
      { id: 1, label: 'Logo 🏢', props: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
      { id: 2, label: 'Nav Links 🔗', props: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
      { id: 3, label: 'Login Button 🔑', props: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto', alignSelf: 'auto', order: 0 } }
    ]
  },
  centering: {
    name: 'Perfect Center',
    container: {
      flexDirection: 'row',
      flexWrap: 'nowrap',
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'stretch',
      gap: 0,
      width: 100,
      height: 300
    },
    itemsCount: 1,
    items: [
      { id: 1, label: 'Centered Box 🎯', props: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto', alignSelf: 'auto', order: 0 } }
    ]
  },
  gallery: {
    name: 'Responsive Card Grid',
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      alignItems: 'stretch',
      alignContent: 'flex-start',
      gap: 16,
      width: 100,
      height: 400
    },
    itemsCount: 6,
    items: Array.from({ length: 6 }, (_, i) => ({
      id: i + 1,
      label: `Card ${i + 1} 🃏`,
      props: { flexGrow: 1, flexShrink: 1, flexBasis: '180px', alignSelf: 'auto', order: 0 }
    }))
  },
  sidebar: {
    name: 'Sidebar Layout',
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      alignItems: 'stretch',
      alignContent: 'stretch',
      gap: 16,
      width: 100,
      height: 380
    },
    itemsCount: 2,
    items: [
      { id: 1, label: 'Sidebar 📁', props: { flexGrow: 1, flexShrink: 1, flexBasis: '180px', alignSelf: 'auto', order: 0 } },
      { id: 2, label: 'Main Content 📝', props: { flexGrow: 3, flexShrink: 1, flexBasis: '320px', alignSelf: 'auto', order: 0 } }
    ]
  }
}

export default function FlexboxPlayground() {
  // Container Properties
  const [flexDirection, setFlexDirection] = useState('row')
  const [flexWrap, setFlexWrap] = useState('nowrap')
  const [justifyContent, setJustifyContent] = useState('flex-start')
  const [alignItems, setAlignItems] = useState('stretch')
  const [alignContent, setAlignContent] = useState('stretch')
  const [gap, setGap] = useState(16)
  const [containerWidth, setContainerWidth] = useState(100)
  const [containerHeight, setContainerHeight] = useState(400)
  
  // Items configuration
  const [items, setItems] = useState([
    { id: 1, label: 'Box 1', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
    { id: 2, label: 'Box 2', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
    { id: 3, label: 'Box 3', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
    { id: 4, label: 'Box 4', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } }
  ])
  const [selectedItemIndex, setSelectedItemIndex] = useState(null)
  const [activeControlTab, setActiveControlTab] = useState('container') // container | item
  const [activePreset, setActivePreset] = useState('')
  const [hoveredProperty, setHoveredProperty] = useState('flex-direction')
  const [showAxis, setShowAxis] = useState(true)
  const [copied, setCopied] = useState(false)
  
  const containerRef = useRef(null)

  // Handle Preset changes
  const applyPreset = (key) => {
    setActivePreset(key)
    const preset = PRESETS[key]
    setFlexDirection(preset.container.flexDirection)
    setFlexWrap(preset.container.flexWrap)
    setJustifyContent(preset.container.justifyContent)
    setAlignItems(preset.container.alignItems)
    setAlignContent(preset.container.alignContent)
    setGap(preset.container.gap)
    setContainerWidth(preset.container.width)
    setContainerHeight(preset.container.height)
    setItems(preset.items.map(item => ({ ...item, props: { ...item.props } })))
    setSelectedItemIndex(null)
    setActiveControlTab('container')
  }

  // Box items adjustment
  const addBox = () => {
    if (items.length >= 10) return
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
    setItems([
      ...items,
      { 
        id: newId, 
        label: `Box ${newId}`, 
        props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } 
      }
    ])
    setActivePreset('')
  }

  const removeBox = () => {
    if (items.length <= 1) return
    setItems(items.slice(0, -1))
    setSelectedItemIndex(null)
    setActivePreset('')
  }

  const updateItemProperty = (prop, val) => {
    if (selectedItemIndex === null) return
    const updated = [...items]
    updated[selectedItemIndex].props[prop] = val
    setItems(updated)
    setActivePreset('')
  }

  const resetAll = () => {
    setFlexDirection('row')
    setFlexWrap('nowrap')
    setJustifyContent('flex-start')
    setAlignItems('stretch')
    setAlignContent('stretch')
    setGap(16)
    setContainerWidth(100)
    setContainerHeight(400)
    setItems([
      { id: 1, label: 'Box 1', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
      { id: 2, label: 'Box 2', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
      { id: 3, label: 'Box 3', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } },
      { id: 4, label: 'Box 4', props: { flexGrow: 0, flexShrink: 1, flexBasis: 'auto', alignSelf: 'auto', order: 0 } }
    ])
    setSelectedItemIndex(null)
    setActiveControlTab('container')
    setActivePreset('')
  }

  // Generate clean CSS output
  const generateCSS = () => {
    let css = `.flex-container {\n`
    css += `  display: flex;\n`
    css += `  flex-direction: ${flexDirection};\n`
    css += `  flex-wrap: ${flexWrap};\n`
    css += `  justify-content: ${justifyContent};\n`
    css += `  align-items: ${alignItems};\n`
    if (flexWrap !== 'nowrap') {
      css += `  align-content: ${alignContent};\n`
    }
    css += `  gap: ${gap}px;\n`
    css += `}\n\n`

    // Generate box custom rules if modified
    let hasCustomItems = false
    items.forEach((item, index) => {
      const p = item.props
      if (p.flexGrow !== 0 || p.flexShrink !== 1 || p.flexBasis !== 'auto' || p.alignSelf !== 'auto' || p.order !== 0) {
        hasCustomItems = true
        css += `.flex-item-${item.id} {\n`
        if (p.order !== 0) css += `  order: ${p.order};\n`
        if (p.flexGrow !== 0) css += `  flex-grow: ${p.flexGrow};\n`
        if (p.flexShrink !== 1) css += `  flex-shrink: ${p.flexShrink};\n`
        if (p.flexBasis !== 'auto') css += `  flex-basis: ${p.flexBasis};\n`
        if (p.alignSelf !== 'auto') css += `  align-self: ${p.alignSelf};\n`
        css += `}\n\n`
      }
    })

    if (!hasCustomItems) {
      css += `.flex-item {\n`
      css += `  /* default properties */\n`
      css += `  flex: 0 1 auto;\n`
      css += `}`
    }

    return css.trim()
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateCSS())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Inline styling for the sandbox flex container
  const sandboxStyle = {
    display: 'flex',
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    alignContent,
    gap: `${gap}px`,
    width: `${containerWidth}%`,
    height: `${containerHeight}px`
  }

  return (
    <div className="playground-layout flex-focus">
      {/* Sidebar controls */}
      <aside className="glass-card flex-focus">
        <div className="card-header">
          <h2>
            <Sliders size={18} />
            Flexbox Settings
          </h2>
          <button className="btn-secondary" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }} onClick={resetAll}>
            Reset
          </button>
        </div>
        
        <div className="card-body">
          {/* Sub-tabs for Container vs Item */}
          <div className="sub-tabs">
            <button 
              className={`sub-tab-btn ${activeControlTab === 'container' ? 'active' : ''}`}
              onClick={() => setActiveControlTab('container')}
            >
              Container Properties
            </button>
            <button 
              className={`sub-tab-btn ${activeControlTab === 'item' ? 'active' : ''}`}
              onClick={() => {
                if (selectedItemIndex === null && items.length > 0) {
                  setSelectedItemIndex(0)
                }
                setActiveControlTab('item')
              }}
            >
              Item Properties
            </button>
          </div>

          {activeControlTab === 'container' ? (
            /* Container Controls */
            <>
              {/* Flex Direction */}
              <div 
                className="control-group" 
                onMouseEnter={() => setHoveredProperty('flex-direction')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label">flex-direction</span>
                  <span className="property-badge">{flexDirection}</span>
                </div>
                <select 
                  className="select-input" 
                  value={flexDirection}
                  onChange={(e) => {
                    setFlexDirection(e.target.value)
                    setActivePreset('')
                  }}
                >
                  <option value="row">row (default)</option>
                  <option value="row-reverse">row-reverse</option>
                  <option value="column">column</option>
                  <option value="column-reverse">column-reverse</option>
                </select>
              </div>

              {/* Flex Wrap */}
              <div 
                className="control-group" 
                onMouseEnter={() => setHoveredProperty('flex-wrap')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label">flex-wrap</span>
                  <span className="property-badge">{flexWrap}</span>
                </div>
                <select 
                  className="select-input" 
                  value={flexWrap}
                  onChange={(e) => {
                    setFlexWrap(e.target.value)
                    setActivePreset('')
                  }}
                >
                  <option value="nowrap">nowrap (default)</option>
                  <option value="wrap">wrap</option>
                  <option value="wrap-reverse">wrap-reverse</option>
                </select>
              </div>

              {/* Justify Content */}
              <div 
                className="control-group" 
                onMouseEnter={() => setHoveredProperty('justify-content')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label">justify-content</span>
                  <span className="property-badge">{justifyContent}</span>
                </div>
                <select 
                  className="select-input" 
                  value={justifyContent}
                  onChange={(e) => {
                    setJustifyContent(e.target.value)
                    setActivePreset('')
                  }}
                >
                  <option value="flex-start">flex-start (default)</option>
                  <option value="flex-end">flex-end</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-around">space-around</option>
                  <option value="space-evenly">space-evenly</option>
                </select>
              </div>

              {/* Align Items */}
              <div 
                className="control-group" 
                onMouseEnter={() => setHoveredProperty('align-items')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label">align-items</span>
                  <span className="property-badge">{alignItems}</span>
                </div>
                <select 
                  className="select-input" 
                  value={alignItems}
                  onChange={(e) => {
                    setAlignItems(e.target.value)
                    setActivePreset('')
                  }}
                >
                  <option value="stretch">stretch (default)</option>
                  <option value="flex-start">flex-start</option>
                  <option value="flex-end">flex-end</option>
                  <option value="center">center</option>
                  <option value="baseline">baseline</option>
                </select>
              </div>

              {/* Align Content */}
              <div 
                className={`control-group ${flexWrap === 'nowrap' ? 'opacity-40' : ''}`}
                onMouseEnter={() => setHoveredProperty('align-content')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label" style={{ color: flexWrap === 'nowrap' ? 'var(--text-muted)' : 'var(--text-secondary)' }}>
                    align-content
                  </span>
                  <span className="property-badge">{alignContent}</span>
                </div>
                <select 
                  className="select-input" 
                  disabled={flexWrap === 'nowrap'}
                  value={alignContent}
                  onChange={(e) => {
                    setAlignContent(e.target.value)
                    setActivePreset('')
                  }}
                >
                  <option value="stretch">stretch (default)</option>
                  <option value="flex-start">flex-start</option>
                  <option value="flex-end">flex-end</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-around">space-around</option>
                </select>
                {flexWrap === 'nowrap' && (
                  <span style={{ fontSize: '0.65rem', color: 'var(--accent)' }}>* Only applies when wrap or wrap-reverse is active</span>
                )}
              </div>

              {/* Gap Slider */}
              <div 
                className="control-group" 
                onMouseEnter={() => setHoveredProperty('gap')}
              >
                <div className="control-label-wrapper">
                  <span className="control-label">gap (spacing)</span>
                  <span className="property-badge">{gap}px</span>
                </div>
                <div className="range-wrapper">
                  <input 
                    type="range" 
                    className="range-input" 
                    min="0" 
                    max="40" 
                    value={gap}
                    onChange={(e) => {
                      setGap(parseInt(e.target.value))
                      setActivePreset('')
                    }}
                  />
                  <span className="range-value">{gap}px</span>
                </div>
              </div>

              {/* Items Count Modifier */}
              <div className="control-group">
                <span className="control-label">Flex Items Count</span>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                  <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }} onClick={removeBox} disabled={items.length <= 1}>
                    <Minus size={14} /> Remove Box
                  </button>
                  <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }} onClick={addBox} disabled={items.length >= 10}>
                    <Plus size={14} /> Add Box
                  </button>
                </div>
              </div>

              {/* Box Width / Height Simulators */}
              <div className="control-group">
                <div className="control-label-wrapper">
                  <span className="control-label">Simulate Container Width</span>
                  <span className="property-badge">{containerWidth}%</span>
                </div>
                <div className="range-wrapper">
                  <input type="range" className="range-input" min="40" max="100" value={containerWidth} onChange={e => setContainerWidth(parseInt(e.target.value))} />
                </div>
              </div>

              <div className="control-group">
                <div className="control-label-wrapper">
                  <span className="control-label">Simulate Container Height</span>
                  <span className="property-badge">{containerHeight}px</span>
                </div>
                <div className="range-wrapper">
                  <input type="range" className="range-input" min="150" max="480" value={containerHeight} onChange={e => setContainerHeight(parseInt(e.target.value))} />
                </div>
              </div>
            </>
          ) : (
            /* Item Controls */
            <>
              {selectedItemIndex === null ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem 0' }}>
                  <Info size={24} style={{ margin: '0 auto 0.5rem' }} />
                  <p style={{ fontSize: '0.85rem' }}>Select a flex item box inside the container to customize its properties.</p>
                </div>
              ) : (
                <>
                  <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--flex-primary)' }}>
                      Editing Box {items[selectedItemIndex].id} ({items[selectedItemIndex].label})
                    </span>
                    <button className="btn-secondary" style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem' }} onClick={() => setSelectedItemIndex(null)}>
                      Deselect
                    </button>
                  </div>

                  {/* flex-grow */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('flex-grow')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">flex-grow</span>
                      <span className="property-badge">{items[selectedItemIndex].props.flexGrow}</span>
                    </div>
                    <div className="range-wrapper">
                      <input 
                        type="range" 
                        className="range-input" 
                        min="0" 
                        max="5" 
                        value={items[selectedItemIndex].props.flexGrow}
                        onChange={(e) => updateItemProperty('flexGrow', parseInt(e.target.value))}
                      />
                      <span className="range-value">{items[selectedItemIndex].props.flexGrow}</span>
                    </div>
                  </div>

                  {/* flex-shrink */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('flex-shrink')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">flex-shrink</span>
                      <span className="property-badge">{items[selectedItemIndex].props.flexShrink}</span>
                    </div>
                    <div className="range-wrapper">
                      <input 
                        type="range" 
                        className="range-input" 
                        min="0" 
                        max="5" 
                        value={items[selectedItemIndex].props.flexShrink}
                        onChange={(e) => updateItemProperty('flexShrink', parseInt(e.target.value))}
                      />
                      <span className="range-value">{items[selectedItemIndex].props.flexShrink}</span>
                    </div>
                  </div>

                  {/* flex-basis */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('flex-basis')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">flex-basis</span>
                      <span className="property-badge">{items[selectedItemIndex].props.flexBasis}</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.flexBasis}
                      onChange={(e) => updateItemProperty('flexBasis', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="0">0</option>
                      <option value="120px">120px</option>
                      <option value="200px">200px</option>
                      <option value="30%">30%</option>
                      <option value="50%">50%</option>
                    </select>
                  </div>

                  {/* align-self */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('align-self')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">align-self</span>
                      <span className="property-badge">{items[selectedItemIndex].props.alignSelf}</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.alignSelf}
                      onChange={(e) => updateItemProperty('alignSelf', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="stretch">stretch</option>
                      <option value="flex-start">flex-start</option>
                      <option value="flex-end">flex-end</option>
                      <option value="center">center</option>
                      <option value="baseline">baseline</option>
                    </select>
                  </div>

                  {/* order */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('order')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">order</span>
                      <span className="property-badge">{items[selectedItemIndex].props.order}</span>
                    </div>
                    <div className="range-wrapper">
                      <input 
                        type="range" 
                        className="range-input" 
                        min="-5" 
                        max="5" 
                        value={items[selectedItemIndex].props.order}
                        onChange={(e) => updateItemProperty('order', parseInt(e.target.value))}
                      />
                      <span className="range-value">{items[selectedItemIndex].props.order}</span>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </aside>

      {/* Main Content Workspace */}
      <section className="canvas-wrapper">
        {/* Preset Toolbar */}
        <div className="toolbar">
          <div className="preset-title">
            <LayoutGrid size={16} style={{ color: 'var(--flex-primary)' }} />
            <span>Flexbox Demonstrations / Presets:</span>
          </div>
          <div className="preset-buttons">
            <button className={`btn-secondary ${activePreset === 'navbar' ? 'active' : ''}`} onClick={() => applyPreset('navbar')}>
              Navigation Bar
            </button>
            <button className={`btn-secondary ${activePreset === 'centering' ? 'active' : ''}`} onClick={() => applyPreset('centering')}>
              Centered Item
            </button>
            <button className={`btn-secondary ${activePreset === 'gallery' ? 'active' : ''}`} onClick={() => applyPreset('gallery')}>
              Responsive Gallery
            </button>
            <button className={`btn-secondary ${activePreset === 'sidebar' ? 'active' : ''}`} onClick={() => applyPreset('sidebar')}>
              Sidebar Layout
            </button>
          </div>
        </div>

        {/* Dynamic Sandbox Display */}
        <div className="visualizer-container flex-focus">
          {/* Axis Labels and visual overlay toggler */}
          <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 100, display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(15,23,42,0.9)', padding: '0.3rem 0.7rem', borderRadius: '8px', border: '1px solid var(--border-color)', pointerEvents: 'auto' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Show Flex Axes:</span>
            <input 
              type="checkbox" 
              checked={showAxis} 
              onChange={(e) => setShowAxis(e.target.checked)} 
              style={{ width: '15px', height: '15px', accentColor: 'var(--flex-primary)', cursor: 'pointer' }}
            />
          </div>

          <div 
            ref={containerRef}
            className="flex-sandbox has-border" 
            style={sandboxStyle}
          >
            {/* Axis Overlays */}
            {showAxis && (
              <FlexAxisOverlay 
                direction={flexDirection} 
                wrap={flexWrap}
                justify={justifyContent}
                align={alignItems}
              />
            )}

            {items.map((item, idx) => {
              const p = item.props
              const isSelected = selectedItemIndex === idx
              const itemStyle = {
                order: p.order,
                flexGrow: p.flexGrow,
                flexShrink: p.flexShrink,
                flexBasis: p.flexBasis,
                alignSelf: p.alignSelf
              }

              // Build a quick properties badge inside the box if items have custom settings
              const hasCustom = p.flexGrow !== 0 || p.flexShrink !== 1 || p.flexBasis !== 'auto' || p.alignSelf !== 'auto' || p.order !== 0
              let customText = []
              if (p.flexGrow !== 0) customText.push(`grow:${p.flexGrow}`)
              if (p.flexShrink !== 1) customText.push(`shrink:${p.flexShrink}`)
              if (p.flexBasis !== 'auto') customText.push(`basis:${p.flexBasis}`)
              if (p.alignSelf !== 'auto') customText.push(`self:${p.alignSelf}`)
              if (p.order !== 0) customText.push(`order:${p.order}`)

              return (
                <div 
                  key={item.id}
                  className={`box-item ${isSelected ? 'selected' : ''}`}
                  style={itemStyle}
                  onClick={() => {
                    setSelectedItemIndex(idx)
                    setActiveControlTab('item')
                  }}
                >
                  <span className="box-index">{item.label}</span>
                  {hasCustom && (
                    <span className="box-properties-pill" title={customText.join(', ')}>
                      {customText.join(' | ')}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Lower section: Explanation and Live Code */}
        <div className="code-generator-section">
          {/* Explanation panel */}
          <div className="glass-card flex-focus explanation-card">
            <div className="card-header">
              <h2>
                <Info size={18} style={{ color: 'var(--flex-primary)' }} />
                CSS property lookup
              </h2>
            </div>
            <div className="card-body" style={{ minHeight: '150px' }}>
              <div className="info-tip">
                <HelpCircle size={24} className="info-tip-icon" />
                <div className="info-tip-content">
                  <h3 style={{ textTransform: 'capitalize', color: 'var(--flex-text)', fontFamily: 'var(--font-mono)' }}>
                    {hoveredProperty}
                  </h3>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.9rem', lineHeight: '1.45' }}>
                    {PROP_EXPLANATIONS[hoveredProperty]}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                💡 Hover over or select a property field in the left settings panel to read its visual purpose and definition. Click boxes in the container to focus and modify individual child boxes.
              </div>
            </div>
          </div>

          {/* Generated Code block */}
          <div className="glass-card flex-focus code-viewer-card">
            <div className="card-header">
              <h2>
                <span>&lt;&gt;</span>
                CSS Output
              </h2>
              <button 
                className="btn-copy" 
                onClick={copyToClipboard}
              >
                <Copy size={14} />
                {copied ? 'Copied!' : 'Copy CSS'}
              </button>
            </div>
            <div className="code-wrapper">
              <div className="code-header-bar">
                <span className="code-lang-label">CSS Stylesheet</span>
              </div>
              <pre className="code-content">
                <span className="selector">.flex-container</span> {'{'}
                {'\n'}  <span className="property">display</span>: <span className="value">flex</span>;
                {'\n'}  <span className="property">flex-direction</span>: <span className="value">{flexDirection}</span>;
                {'\n'}  <span className="property">flex-wrap</span>: <span className="value">{flexWrap}</span>;
                {'\n'}  <span className="property">justify-content</span>: <span className="value">{justifyContent}</span>;
                {'\n'}  <span className="property">align-items</span>: <span className="value">{alignItems}</span>;
                {flexWrap !== 'nowrap' && (
                  <>
                    {'\n'}  <span className="property">align-content</span>: <span className="value">{alignContent}</span>;
                  </>
                )}
                {'\n'}  <span className="property">gap</span>: <span className="value">{gap}px</span>;
                {'\n'}{'}'}
                {'\n'}{'\n'}
                {items.some(item => {
                  const p = item.props
                  return p.flexGrow !== 0 || p.flexShrink !== 1 || p.flexBasis !== 'auto' || p.alignSelf !== 'auto' || p.order !== 0
                }) ? (
                  items.map(item => {
                    const p = item.props
                    if (p.flexGrow === 0 && p.flexShrink === 1 && p.flexBasis === 'auto' && p.alignSelf === 'auto' && p.order === 0) return null
                    return (
                      <span key={item.id}>
                        <span className="selector">.flex-item-{item.id}</span> {'{'}
                        {p.order !== 0 && <>{'\n'}  <span className="property">order</span>: <span className="value">{p.order}</span>;</>}
                        {p.flexGrow !== 0 && <>{'\n'}  <span className="property">flex-grow</span>: <span className="value">{p.flexGrow}</span>;</>}
                        {p.flexShrink !== 1 && <>{'\n'}  <span className="property">flex-shrink</span>: <span className="value">{p.flexShrink}</span>;</>}
                        {p.flexBasis !== 'auto' && <>{'\n'}  <span className="property">flex-basis</span>: <span className="value">{p.flexBasis}</span>;</>}
                        {p.alignSelf !== 'auto' && <>{'\n'}  <span className="property">align-self</span>: <span className="value">{p.alignSelf}</span>;</>}
                        {'\n'}{'}'}
                        {'\n'}{'\n'}
                      </span>
                    )
                  })
                ) : (
                  <>
                    <span className="comment">/* Individual flex-item overrides */</span>
                    {'\n'}<span className="selector">.flex-item</span> {'{'}
                    {'\n'}  <span className="comment">/* flex: flex-grow flex-shrink flex-basis */</span>
                    {'\n'}  <span className="property">flex</span>: <span className="value">0 1 auto</span>;
                    {'\n'}{'}'}
                  </>
                )}
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Subcomponent that overlays Axis Lines visually based on Direction and settings
function FlexAxisOverlay({ direction, wrap, justify, align }) {
  const isRow = direction.startsWith('row')
  const isColumn = direction.startsWith('column')
  const isReverse = direction.endsWith('reverse')

  // Setup styles for axes dynamically
  let mainStyle = {}
  let crossStyle = {}

  let mainArrow = '➔'
  let crossArrow = '➔'

  // Approximate relative overlay positions
  if (isRow) {
    mainStyle = {
      left: '5%',
      right: '5%',
      top: justify === 'center' ? '45%' : justify === 'flex-end' ? '85%' : '15%',
      width: '90%',
      height: '0px'
    }
    if (isReverse) {
      mainStyle.transform = 'rotate(180deg)'
    }

    crossStyle = {
      left: align === 'center' ? '45%' : align === 'flex-end' ? '85%' : '15%',
      top: '5%',
      bottom: '5%',
      width: '0px',
      height: '90%'
    }
    if (wrap === 'wrap-reverse') {
      crossStyle.transform = 'rotate(180deg)'
    } else {
      crossStyle.transform = 'rotate(90deg)' // Pointing downwards
    }
  } else if (isColumn) {
    mainStyle = {
      left: justify === 'center' ? '45%' : justify === 'flex-end' ? '85%' : '15%',
      top: '5%',
      bottom: '5%',
      width: '0px',
      height: '90%',
      transform: isReverse ? 'rotate(270deg)' : 'rotate(90deg)'
    }

    crossStyle = {
      left: '5%',
      right: '5%',
      top: align === 'center' ? '45%' : align === 'flex-end' ? '85%' : '15%',
      width: '90%',
      height: '0px'
    }
    if (wrap === 'wrap-reverse') {
      crossStyle.transform = 'rotate(180deg)'
    } else {
      crossStyle.transform = 'rotate(0deg)' // Pointing rightwards
    }
  }

  return (
    <div className="axis-overlay">
      {/* Main Axis */}
      <div className="axis-line main" style={mainStyle}>
        <div className="axis-label main">
          Main Axis
        </div>
        <div className="axis-arrow main" style={{ right: '-5px', transform: 'translateX(50%)' }}>
          {mainArrow}
        </div>
      </div>

      {/* Cross Axis */}
      <div className="axis-line cross" style={crossStyle}>
        <div className="axis-label cross">
          Cross Axis
        </div>
        <div className="axis-arrow cross" style={{ right: '-5px', transform: 'translateX(50%)' }}>
          {crossArrow}
        </div>
      </div>
    </div>
  )
}
