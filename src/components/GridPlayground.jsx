import { useState, useRef, useEffect } from 'react'
import { Info, Copy, Plus, Minus, Sliders, LayoutGrid, HelpCircle } from 'lucide-react'

const PROP_EXPLANATIONS = {
  'grid-template-columns': 'Defines the columns of the grid with a space-separated list of values. The values represent the track size, and the space between them represents the grid line.',
  'grid-template-rows': 'Defines the rows of the grid with a space-separated list of values. The values represent the row height and track sizes.',
  'gap': 'A shorthand for row-gap and column-gap. It defines the size of the grid gutters (gutters between columns and rows).',
  'justify-items': 'Aligns grid items along the inline (row) axis. This value applies to all grid items inside the container.',
  'align-items': 'Aligns grid items along the block (column) axis. This value applies to all grid items inside the container.',
  'justify-content': 'Aligns the grid container along the inline (row) axis when the total size of grid tracks is smaller than the grid container.',
  'align-content': 'Aligns the grid container along the block (column) axis when the total size of grid tracks is smaller than the grid container.',
  'grid-auto-flow': 'Controls how the auto-placement algorithm works, specifying exactly how auto-placed items get flowed into the grid.',
  'grid-column': 'A shorthand for grid-column-start and grid-column-end. Specifies a grid item\'s size and location in a grid layout by defining its column tracks.',
  'grid-row': 'A shorthand for grid-row-start and grid-row-end. Specifies a grid item\'s size and location in a grid layout by defining its row tracks.',
  'justify-self': 'Aligns a grid item inside its cell along the inline (row) axis, overriding the container\'s justify-items alignment.',
  'align-self': 'Aligns a grid item inside its cell along the block (column) axis, overriding the container\'s align-items alignment.'
}

const PRESETS = {
  holygrail: {
    name: 'Holy Grail Layout',
    container: {
      columnsPreset: 'custom',
      customColumns: '200px 1fr 200px',
      rowsPreset: 'custom',
      customRows: '60px 1fr 60px',
      gap: 12,
      justifyItems: 'stretch',
      alignItems: 'stretch',
      justifyContent: 'stretch',
      alignContent: 'stretch',
      gridAutoFlow: 'row'
    },
    itemsCount: 5,
    items: [
      { id: 1, label: 'Header 👑', props: { colStart: '1', colEnd: '-1', rowStart: '1', rowEnd: '2', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 2, label: 'Sidebar L 📁', props: { colStart: '1', colEnd: '2', rowStart: '2', rowEnd: '3', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 3, label: 'Main Content 📝', props: { colStart: '2', colEnd: '3', rowStart: '2', rowEnd: '3', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 4, label: 'Sidebar R 📁', props: { colStart: '3', colEnd: '4', rowStart: '2', rowEnd: '3', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 5, label: 'Footer 👣', props: { colStart: '1', colEnd: '-1', rowStart: '3', rowEnd: '4', justifySelf: 'auto', alignSelf: 'auto' } }
    ]
  },
  dashboard: {
    name: 'Dashboard Panels',
    container: {
      columnsPreset: 'repeat(4, 1fr)',
      customColumns: 'repeat(4, 1fr)',
      rowsPreset: 'repeat(3, 1fr)',
      customRows: 'repeat(3, 1fr)',
      gap: 16,
      justifyItems: 'stretch',
      alignItems: 'stretch',
      justifyContent: 'stretch',
      alignContent: 'stretch',
      gridAutoFlow: 'row'
    },
    itemsCount: 6,
    items: [
      { id: 1, label: 'Hero Banner 📊', props: { colStart: 'span 4', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 2, label: 'Chart A 📈', props: { colStart: 'span 2', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 3, label: 'Chart B 📉', props: { colStart: 'span 2', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 4, label: 'Card 1 📦', props: { colStart: 'span 1', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 5, label: 'Card 2 📦', props: { colStart: 'span 1', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 6, label: 'Large Feed 📰', props: { colStart: 'span 2', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } }
    ]
  },
  autofit: {
    name: 'Auto-Fit Grid',
    container: {
      columnsPreset: 'repeat(auto-fit, minmax(130px, 1fr))',
      customColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
      rowsPreset: 'none',
      customRows: 'auto',
      gap: 12,
      justifyItems: 'stretch',
      alignItems: 'stretch',
      justifyContent: 'stretch',
      alignContent: 'stretch',
      gridAutoFlow: 'row'
    },
    itemsCount: 6,
    items: Array.from({ length: 6 }, (_, i) => ({
      id: i + 1,
      label: `Card ${i + 1} 📇`,
      props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' }
    }))
  }
}

export default function GridPlayground() {
  // Container Grid templates properties
  const [columnsPreset, setColumnsPreset] = useState('repeat(3, 1fr)')
  const [customColumns, setCustomColumns] = useState('repeat(3, 1fr)')
  const [rowsPreset, setRowsPreset] = useState('repeat(3, 1fr)')
  const [customRows, setCustomRows] = useState('repeat(3, 1fr)')
  const [rowGap, setRowGap] = useState(12)
  const [colGap, setColGap] = useState(12)
  
  // Container alignment properties
  const [justifyItems, setJustifyItems] = useState('stretch')
  const [alignItems, setAlignItems] = useState('stretch')
  const [justifyContent, setJustifyContent] = useState('stretch')
  const [alignContent, setAlignContent] = useState('stretch')
  const [gridAutoFlow, setGridAutoFlow] = useState('row')
  
  // Sandbox container size simulators
  const [containerWidth, setContainerWidth] = useState(100)
  const [containerHeight, setContainerHeight] = useState(400)

  // Items layout configuration
  const [items, setItems] = useState([
    { id: 1, label: 'Box 1', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
    { id: 2, label: 'Box 2', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
    { id: 3, label: 'Box 3', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
    { id: 4, label: 'Box 4', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
    { id: 5, label: 'Box 5', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
    { id: 6, label: 'Box 6', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } }
  ])
  
  const [selectedItemIndex, setSelectedItemIndex] = useState(null)
  const [activeControlTab, setActiveControlTab] = useState('container') // container | item
  const [activePreset, setActivePreset] = useState('')
  const [hoveredProperty, setHoveredProperty] = useState('grid-template-columns')
  const [showGridLines, setShowGridLines] = useState(true)
  const [copied, setCopied] = useState(false)
  
  const containerRef = useRef(null)

  // Quick select Column/Row presets helper
  const handleColumnsPresetChange = (val) => {
    setColumnsPreset(val)
    if (val === 'repeat(3, 1fr)') {
      setCustomColumns('repeat(3, 1fr)')
    } else if (val === 'repeat(4, 1fr)') {
      setCustomColumns('repeat(4, 1fr)')
    } else if (val === 'repeat(auto-fit, minmax(130px, 1fr))') {
      setCustomColumns('repeat(auto-fit, minmax(130px, 1fr))')
    } else if (val === 'repeat(auto-fill, minmax(100px, 1fr))') {
      setCustomColumns('repeat(auto-fill, minmax(100px, 1fr))')
    } else if (val === '1fr 2fr 1fr') {
      setCustomColumns('1fr 2fr 1fr')
    } else if (val === 'custom') {
      // Keep whatever custom is there
    }
    setActivePreset('')
  }

  const handleRowsPresetChange = (val) => {
    setRowsPreset(val)
    if (val === 'repeat(3, 1fr)') {
      setCustomRows('repeat(3, 1fr)')
    } else if (val === 'repeat(2, 1fr)') {
      setCustomRows('repeat(2, 1fr)')
    } else if (val === 'none') {
      setCustomRows('auto')
    } else if (val === 'custom') {
      // Keep whatever custom rows
    }
    setActivePreset('')
  }

  // Handle preset application
  const applyPreset = (key) => {
    setActivePreset(key)
    const preset = PRESETS[key]
    setColumnsPreset(preset.container.columnsPreset)
    setCustomColumns(preset.container.customColumns)
    setRowsPreset(preset.container.rowsPreset)
    setCustomRows(preset.container.customRows)
    setRowGap(preset.container.gap)
    setColGap(preset.container.gap)
    setJustifyItems(preset.container.justifyItems)
    setAlignItems(preset.container.alignItems)
    setJustifyContent(preset.container.justifyContent)
    setAlignContent(preset.container.alignContent)
    setGridAutoFlow(preset.container.gridAutoFlow)
    setItems(preset.items.map(item => ({ ...item, props: { ...item.props } })))
    setSelectedItemIndex(null)
    setActiveControlTab('container')
  }

  // Adding/removing item boxes
  const addBox = () => {
    if (items.length >= 24) return
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
    setItems([
      ...items,
      {
        id: newId,
        label: `Box ${newId}`,
        props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' }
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
    setColumnsPreset('repeat(3, 1fr)')
    setCustomColumns('repeat(3, 1fr)')
    setRowsPreset('repeat(3, 1fr)')
    setCustomRows('repeat(3, 1fr)')
    setRowGap(12)
    setColGap(12)
    setJustifyItems('stretch')
    setAlignItems('stretch')
    setJustifyContent('stretch')
    setAlignContent('stretch')
    setGridAutoFlow('row')
    setContainerWidth(100)
    setContainerHeight(400)
    setItems([
      { id: 1, label: 'Box 1', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 2, label: 'Box 2', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 3, label: 'Box 3', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 4, label: 'Box 4', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 5, label: 'Box 5', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } },
      { id: 6, label: 'Box 6', props: { colStart: 'auto', colEnd: 'auto', rowStart: 'auto', rowEnd: 'auto', justifySelf: 'auto', alignSelf: 'auto' } }
    ])
    setSelectedItemIndex(null)
    setActiveControlTab('container')
    setActivePreset('')
  }

  // Generate CSS Output
  const generateCSS = () => {
    let css = `.grid-container {\n`
    css += `  display: grid;\n`
    css += `  grid-template-columns: ${customColumns};\n`
    if (customRows !== 'auto') {
      css += `  grid-template-rows: ${customRows};\n`
    }
    if (rowGap === colGap) {
      css += `  gap: ${rowGap}px;\n`
    } else {
      css += `  column-gap: ${colGap}px;\n`
      css += `  row-gap: ${rowGap}px;\n`
    }
    css += `  justify-items: ${justifyItems};\n`
    css += `  align-items: ${alignItems};\n`
    css += `  justify-content: ${justifyContent};\n`
    css += `  align-content: ${alignContent};\n`
    css += `  grid-auto-flow: ${gridAutoFlow};\n`
    css += `}\n\n`

    let hasCustomItems = false
    items.forEach(item => {
      const p = item.props
      if (p.colStart !== 'auto' || p.colEnd !== 'auto' || p.rowStart !== 'auto' || p.rowEnd !== 'auto' || p.justifySelf !== 'auto' || p.alignSelf !== 'auto') {
        hasCustomItems = true
        css += `.grid-item-${item.id} {\n`
        if (p.colStart !== 'auto' || p.colEnd !== 'auto') {
          const colStr = p.colStart !== 'auto' && p.colEnd !== 'auto' 
            ? `${p.colStart} / ${p.colEnd}` 
            : p.colStart !== 'auto' ? p.colStart : `span ${p.colEnd}`
          css += `  grid-column: ${colStr};\n`
        }
        if (p.rowStart !== 'auto' || p.rowEnd !== 'auto') {
          const rowStr = p.rowStart !== 'auto' && p.rowEnd !== 'auto' 
            ? `${p.rowStart} / ${p.rowEnd}` 
            : p.rowStart !== 'auto' ? p.rowStart : `span ${p.rowEnd}`
          css += `  grid-row: ${rowStr};\n`
        }
        if (p.justifySelf !== 'auto') css += `  justify-self: ${p.justifySelf};\n`
        if (p.alignSelf !== 'auto') css += `  align-self: ${p.alignSelf};\n`
        css += `}\n\n`
      }
    })

    if (!hasCustomItems) {
      css += `.grid-item {\n`
      css += `  /* default items auto-arrange */\n`
      css += `}`
    }

    return css.trim()
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateCSS())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sandboxStyle = {
    gridTemplateColumns: customColumns,
    gridTemplateRows: customRows,
    columnGap: `${colGap}px`,
    rowGap: `${rowGap}px`,
    justifyItems,
    alignItems,
    justifyContent,
    alignContent,
    gridAutoFlow,
    width: `${containerWidth}%`,
    height: `${containerHeight}px`
  }

  return (
    <div className="playground-layout grid-focus">
      {/* Sidebar Controls */}
      <aside className="glass-card grid-focus">
        <div className="card-header">
          <h2>
            <Sliders size={18} />
            Grid Settings
          </h2>
          <button className="btn-secondary" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }} onClick={resetAll}>
            Reset
          </button>
        </div>

        <div className="card-body">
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
              {/* Grid Columns */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-template-columns')}>
                <div className="control-label-wrapper">
                  <span className="control-label">grid-template-columns</span>
                </div>
                <select 
                  className="select-input" 
                  value={columnsPreset}
                  onChange={(e) => handleColumnsPresetChange(e.target.value)}
                >
                  <option value="repeat(3, 1fr)">repeat(3, 1fr) - 3 Columns</option>
                  <option value="repeat(4, 1fr)">repeat(4, 1fr) - 4 Columns</option>
                  <option value="repeat(auto-fit, minmax(130px, 1fr))">repeat(auto-fit, minmax(130px, 1fr))</option>
                  <option value="repeat(auto-fill, minmax(100px, 1fr))">repeat(auto-fill, minmax(100px, 1fr))</option>
                  <option value="1fr 2fr 1fr">1fr 2fr 1fr (Sidebar grid)</option>
                  <option value="custom">Custom Columns Definition...</option>
                </select>
                {columnsPreset === 'custom' && (
                  <input 
                    type="text" 
                    className="select-input" 
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginTop: '0.3rem' }}
                    value={customColumns}
                    onChange={(e) => setCustomColumns(e.target.value)}
                    placeholder="e.g. 150px 1fr 200px"
                  />
                )}
              </div>

              {/* Grid Rows */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-template-rows')}>
                <div className="control-label-wrapper">
                  <span className="control-label">grid-template-rows</span>
                </div>
                <select 
                  className="select-input" 
                  value={rowsPreset}
                  onChange={(e) => handleRowsPresetChange(e.target.value)}
                >
                  <option value="repeat(3, 1fr)">repeat(3, 1fr) - 3 Rows</option>
                  <option value="repeat(2, 1fr)">repeat(2, 1fr) - 2 Rows</option>
                  <option value="none">none (auto sizing)</option>
                  <option value="custom">Custom Rows Definition...</option>
                </select>
                {rowsPreset === 'custom' && (
                  <input 
                    type="text" 
                    className="select-input" 
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginTop: '0.3rem' }}
                    value={customRows}
                    onChange={(e) => setCustomRows(e.target.value)}
                    placeholder="e.g. 60px auto 60px"
                  />
                )}
              </div>

              {/* Grid Gap */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('gap')}>
                <div className="control-label-wrapper">
                  <span className="control-label">column-gap</span>
                  <span className="property-badge">{colGap}px</span>
                </div>
                <div className="range-wrapper">
                  <input 
                    type="range" 
                    className="range-input" 
                    min="0" 
                    max="40" 
                    value={colGap} 
                    onChange={e => {
                      setColGap(parseInt(e.target.value))
                      setActivePreset('')
                    }} 
                  />
                </div>
              </div>

              <div className="control-group" onMouseEnter={() => setHoveredProperty('gap')}>
                <div className="control-label-wrapper">
                  <span className="control-label">row-gap</span>
                  <span className="property-badge">{rowGap}px</span>
                </div>
                <div className="range-wrapper">
                  <input 
                    type="range" 
                    className="range-input" 
                    min="0" 
                    max="40" 
                    value={rowGap} 
                    onChange={e => {
                      setRowGap(parseInt(e.target.value))
                      setActivePreset('')
                    }} 
                  />
                </div>
              </div>

              {/* justify-items */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('justify-items')}>
                <div className="control-label-wrapper">
                  <span className="control-label">justify-items</span>
                  <span className="property-badge">{justifyItems}</span>
                </div>
                <select className="select-input" value={justifyItems} onChange={e => { setJustifyItems(e.target.value); setActivePreset('') }}>
                  <option value="stretch">stretch (default)</option>
                  <option value="start">start</option>
                  <option value="end">end</option>
                  <option value="center">center</option>
                </select>
              </div>

              {/* align-items */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('align-items')}>
                <div className="control-label-wrapper">
                  <span className="control-label">align-items</span>
                  <span className="property-badge">{alignItems}</span>
                </div>
                <select className="select-input" value={alignItems} onChange={e => { setAlignItems(e.target.value); setActivePreset('') }}>
                  <option value="stretch">stretch (default)</option>
                  <option value="start">start</option>
                  <option value="end">end</option>
                  <option value="center">center</option>
                </select>
              </div>

              {/* justify-content */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('justify-content')}>
                <div className="control-label-wrapper">
                  <span className="control-label">justify-content</span>
                  <span className="property-badge">{justifyContent}</span>
                </div>
                <select className="select-input" value={justifyContent} onChange={e => { setJustifyContent(e.target.value); setActivePreset('') }}>
                  <option value="stretch">stretch (default)</option>
                  <option value="start">start</option>
                  <option value="end">end</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-around">space-around</option>
                  <option value="space-evenly">space-evenly</option>
                </select>
              </div>

              {/* align-content */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('align-content')}>
                <div className="control-label-wrapper">
                  <span className="control-label">align-content</span>
                  <span className="property-badge">{alignContent}</span>
                </div>
                <select className="select-input" value={alignContent} onChange={e => { setAlignContent(e.target.value); setActivePreset('') }}>
                  <option value="stretch">stretch (default)</option>
                  <option value="start">start</option>
                  <option value="end">end</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-around">space-around</option>
                  <option value="space-evenly">space-evenly</option>
                </select>
              </div>

              {/* grid-auto-flow */}
              <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-auto-flow')}>
                <div className="control-label-wrapper">
                  <span className="control-label">grid-auto-flow</span>
                  <span className="property-badge">{gridAutoFlow}</span>
                </div>
                <select className="select-input" value={gridAutoFlow} onChange={e => { setGridAutoFlow(e.target.value); setActivePreset('') }}>
                  <option value="row">row (default)</option>
                  <option value="column">column</option>
                  <option value="row dense">row dense</option>
                  <option value="column dense">column dense</option>
                </select>
              </div>

              {/* Items modifier */}
              <div className="control-group">
                <span className="control-label">Grid Items Count</span>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                  <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }} onClick={removeBox} disabled={items.length <= 1}>
                    <Minus size={14} /> Remove Box
                  </button>
                  <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }} onClick={addBox} disabled={items.length >= 24}>
                    <Plus size={14} /> Add Box
                  </button>
                </div>
              </div>

              {/* Container Width / Height Simulators */}
              <div className="control-group">
                <div className="control-label-wrapper">
                  <span className="control-label">Simulate Container Width</span>
                  <span className="property-badge">{containerWidth}%</span>
                </div>
                <div className="range-wrapper">
                  <input type="range" className="range-input" min="50" max="100" value={containerWidth} onChange={e => setContainerWidth(parseInt(e.target.value))} />
                </div>
              </div>

              <div className="control-group">
                <div className="control-label-wrapper">
                  <span className="control-label">Simulate Container Height</span>
                  <span className="property-badge">{containerHeight}px</span>
                </div>
                <div className="range-wrapper">
                  <input type="range" className="range-input" min="200" max="480" value={containerHeight} onChange={e => setContainerHeight(parseInt(e.target.value))} />
                </div>
              </div>
            </>
          ) : (
            /* Item Controls */
            <>
              {selectedItemIndex === null ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem 0' }}>
                  <Info size={24} style={{ margin: '0 auto 0.5rem' }} />
                  <p style={{ fontSize: '0.85rem' }}>Select a grid item box in the container to customize its cell sizing and placement.</p>
                </div>
              ) : (
                <>
                  <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--grid-primary)' }}>
                      Editing Box {items[selectedItemIndex].id} ({items[selectedItemIndex].label})
                    </span>
                    <button className="btn-secondary" style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem' }} onClick={() => setSelectedItemIndex(null)}>
                      Deselect
                    </button>
                  </div>

                  {/* Grid Column Start */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-column')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">grid-column-start</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.colStart}
                      onChange={(e) => updateItemProperty('colStart', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="1">Line 1</option>
                      <option value="2">Line 2</option>
                      <option value="3">Line 3</option>
                      <option value="4">Line 4</option>
                      <option value="5">Line 5</option>
                      <option value="span 2">span 2 (Extend size)</option>
                      <option value="span 3">span 3</option>
                    </select>
                  </div>

                  {/* Grid Column End */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-column')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">grid-column-end</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.colEnd}
                      onChange={(e) => updateItemProperty('colEnd', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="-1">Line -1 (Full width)</option>
                      <option value="2">Line 2</option>
                      <option value="3">Line 3</option>
                      <option value="4">Line 4</option>
                      <option value="5">Line 5</option>
                      <option value="span 2">span 2 (Extend size)</option>
                      <option value="span 3">span 3</option>
                    </select>
                  </div>

                  {/* Grid Row Start */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-row')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">grid-row-start</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.rowStart}
                      onChange={(e) => updateItemProperty('rowStart', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="1">Line 1</option>
                      <option value="2">Line 2</option>
                      <option value="3">Line 3</option>
                      <option value="4">Line 4</option>
                      <option value="span 2">span 2</option>
                      <option value="span 3">span 3</option>
                    </select>
                  </div>

                  {/* Grid Row End */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('grid-row')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">grid-row-end</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.rowEnd}
                      onChange={(e) => updateItemProperty('rowEnd', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="-1">Line -1 (Full height)</option>
                      <option value="2">Line 2</option>
                      <option value="3">Line 3</option>
                      <option value="4">Line 4</option>
                      <option value="span 2">span 2</option>
                      <option value="span 3">span 3</option>
                    </select>
                  </div>

                  {/* justify-self */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('justify-self')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">justify-self</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.justifySelf}
                      onChange={(e) => updateItemProperty('justifySelf', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="stretch">stretch</option>
                      <option value="start">start</option>
                      <option value="end">end</option>
                      <option value="center">center</option>
                    </select>
                  </div>

                  {/* align-self */}
                  <div className="control-group" onMouseEnter={() => setHoveredProperty('align-self')}>
                    <div className="control-label-wrapper">
                      <span className="control-label">align-self</span>
                    </div>
                    <select 
                      className="select-input" 
                      value={items[selectedItemIndex].props.alignSelf}
                      onChange={(e) => updateItemProperty('alignSelf', e.target.value)}
                    >
                      <option value="auto">auto (default)</option>
                      <option value="stretch">stretch</option>
                      <option value="start">start</option>
                      <option value="end">end</option>
                      <option value="center">center</option>
                    </select>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </aside>

      {/* Main Grid Canvas Workspace */}
      <section className="canvas-wrapper">
        {/* Preset Toolbar */}
        <div className="toolbar">
          <div className="preset-title">
            <LayoutGrid size={16} style={{ color: 'var(--grid-primary)' }} />
            <span>Grid Demonstrations / Presets:</span>
          </div>
          <div className="preset-buttons">
            <button className={`btn-secondary ${activePreset === 'holygrail' ? 'active' : ''}`} onClick={() => applyPreset('holygrail')}>
              Holy Grail Layout
            </button>
            <button className={`btn-secondary ${activePreset === 'dashboard' ? 'active' : ''}`} onClick={() => applyPreset('dashboard')}>
              Dashboard Panels
            </button>
            <button className={`btn-secondary ${activePreset === 'autofit' ? 'active' : ''}`} onClick={() => applyPreset('autofit')}>
              Auto-Fit Responsive
            </button>
          </div>
        </div>

        {/* Sandbox container canvas */}
        <div className="visualizer-container grid-focus">
          {/* Overlay line toggler */}
          <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 100, display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(15,23,42,0.9)', padding: '0.3rem 0.7rem', borderRadius: '8px', border: '1px solid var(--border-color)', pointerEvents: 'auto' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Show Grid Lines:</span>
            <input 
              type="checkbox" 
              checked={showGridLines} 
              onChange={(e) => setShowGridLines(e.target.checked)} 
              style={{ width: '15px', height: '15px', accentColor: 'var(--grid-primary)', cursor: 'pointer' }}
            />
          </div>

          <div 
            ref={containerRef}
            className="grid-sandbox has-border" 
            style={sandboxStyle}
          >
            {/* Grid Line numbers marker overlay */}
            {showGridLines && containerRef.current && (
              <GridLinesOverlay 
                containerEl={containerRef.current} 
                customColumns={customColumns}
                customRows={customRows}
              />
            )}

            {items.map((item, idx) => {
              const p = item.props
              const isSelected = selectedItemIndex === idx

              // Build item inline styles
              const itemStyle = {
                justifySelf: p.justifySelf !== 'auto' ? p.justifySelf : undefined,
                alignSelf: p.alignSelf !== 'auto' ? p.alignSelf : undefined,
              }

              // Apply grid column start/end
              if (p.colStart !== 'auto' || p.colEnd !== 'auto') {
                itemStyle.gridColumn = p.colStart !== 'auto' && p.colEnd !== 'auto'
                  ? `${p.colStart} / ${p.colEnd}`
                  : p.colStart !== 'auto' ? p.colStart : `span ${p.colEnd}`
              }

              // Apply grid row start/end
              if (p.rowStart !== 'auto' || p.rowEnd !== 'auto') {
                itemStyle.gridRow = p.rowStart !== 'auto' && p.rowEnd !== 'auto'
                  ? `${p.rowStart} / ${p.rowEnd}`
                  : p.rowStart !== 'auto' ? p.rowStart : `span ${p.rowEnd}`
              }

              const hasCustom = p.colStart !== 'auto' || p.colEnd !== 'auto' || p.rowStart !== 'auto' || p.rowEnd !== 'auto' || p.justifySelf !== 'auto' || p.alignSelf !== 'auto'
              let customText = []
              if (p.colStart !== 'auto' || p.colEnd !== 'auto') {
                const colStr = p.colStart !== 'auto' && p.colEnd !== 'auto' ? `${p.colStart}/${p.colEnd}` : p.colStart !== 'auto' ? p.colStart : `span ${p.colEnd}`
                customText.push(`col: ${colStr}`)
              }
              if (p.rowStart !== 'auto' || p.rowEnd !== 'auto') {
                const rowStr = p.rowStart !== 'auto' && p.rowEnd !== 'auto' ? `${p.rowStart}/${p.rowEnd}` : p.rowStart !== 'auto' ? p.rowStart : `span ${p.rowEnd}`
                customText.push(`row: ${rowStr}`)
              }
              if (p.justifySelf !== 'auto') customText.push(`self-align: ${p.justifySelf}`)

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

        {/* CSS Code generator and Info card */}
        <div className="code-generator-section">
          {/* Explanation Lookup */}
          <div className="glass-card grid-focus explanation-card">
            <div className="card-header">
              <h2>
                <Info size={18} style={{ color: 'var(--grid-primary)' }} />
                CSS property lookup
              </h2>
            </div>
            <div className="card-body" style={{ minHeight: '150px' }}>
              <div className="info-tip">
                <HelpCircle size={24} className="info-tip-icon" />
                <div className="info-tip-content">
                  <h3 style={{ textTransform: 'capitalize', color: 'var(--grid-text)', fontFamily: 'var(--font-mono)' }}>
                    {hoveredProperty}
                  </h3>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.9rem', lineHeight: '1.45' }}>
                    {PROP_EXPLANATIONS[hoveredProperty]}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                💡 CSS Grid is a 2D layout model. Selecting cards inside the Grid container lets you specify row/column coordinate spans. Use custom inputs to type complex grid templates like `100px 1fr 120px` or `repeat(auto-fit, minmax(130px, 1fr))`.
              </div>
            </div>
          </div>

          {/* Generated Code Block */}
          <div className="glass-card grid-focus code-viewer-card">
            <div className="card-header">
              <h2>
                <span>&lt;&gt;</span>
                CSS Output
              </h2>
              <button className="btn-copy" onClick={copyToClipboard}>
                <Copy size={14} />
                {copied ? 'Copied!' : 'Copy CSS'}
              </button>
            </div>
            <div className="code-wrapper">
              <div className="code-header-bar">
                <span className="code-lang-label">CSS Stylesheet</span>
              </div>
              <pre className="code-content">
                <span className="selector">.grid-container</span> {'{'}
                {'\n'}  <span className="property">display</span>: <span className="value">grid</span>;
                {'\n'}  <span className="property">grid-template-columns</span>: <span className="value">{customColumns}</span>;
                {customRows !== 'auto' && (
                  <>
                    {'\n'}  <span className="property">grid-template-rows</span>: <span className="value">{customRows}</span>;
                  </>
                )}
                {rowGap === colGap ? (
                  <>
                    {'\n'}  <span className="property">gap</span>: <span className="value">{rowGap}px</span>;
                  </>
                ) : (
                  <>
                    {'\n'}  <span className="property">column-gap</span>: <span className="value">{colGap}px</span>;
                    {'\n'}  <span className="property">row-gap</span>: <span className="value">{rowGap}px</span>;
                  </>
                )}
                {'\n'}  <span className="property">justify-items</span>: <span className="value">{justifyItems}</span>;
                {'\n'}  <span className="property">align-items</span>: <span className="value">{alignItems}</span>;
                {'\n'}  <span className="property">justify-content</span>: <span className="value">{justifyContent}</span>;
                {'\n'}  <span className="property">align-content</span>: <span className="value">{alignContent}</span>;
                {'\n'}  <span className="property">grid-auto-flow</span>: <span className="value">{gridAutoFlow}</span>;
                {'\n'}{'}'}
                {'\n'}{'\n'}
                {items.some(item => {
                  const p = item.props
                  return p.colStart !== 'auto' || p.colEnd !== 'auto' || p.rowStart !== 'auto' || p.rowEnd !== 'auto' || p.justifySelf !== 'auto' || p.alignSelf !== 'auto'
                }) ? (
                  items.map(item => {
                    const p = item.props
                    if (p.colStart === 'auto' && p.colEnd === 'auto' && p.rowStart === 'auto' && p.rowEnd === 'auto' && p.justifySelf === 'auto' && p.alignSelf === 'auto') return null
                    return (
                      <span key={item.id}>
                        <span className="selector">.grid-item-{item.id}</span> {'{'}
                        {(p.colStart !== 'auto' || p.colEnd !== 'auto') && (
                          <>{'\n'}  <span className="property">grid-column</span>: <span className="value">{
                            p.colStart !== 'auto' && p.colEnd !== 'auto' 
                              ? `${p.colStart} / ${p.colEnd}` 
                              : p.colStart !== 'auto' ? p.colStart : `span ${p.colEnd}`
                          }</span>;</>
                        )}
                        {(p.rowStart !== 'auto' || p.rowEnd !== 'auto') && (
                          <>{'\n'}  <span className="property">grid-row</span>: <span className="value">{
                            p.rowStart !== 'auto' && p.rowEnd !== 'auto' 
                              ? `${p.rowStart} / ${p.rowEnd}` 
                              : p.rowStart !== 'auto' ? p.rowStart : `span ${p.rowEnd}`
                          }</span>;</>
                        )}
                        {p.justifySelf !== 'auto' && <>{'\n'}  <span className="property">justify-self</span>: <span className="value">{p.justifySelf}</span>;</>}
                        {p.alignSelf !== 'auto' && <>{'\n'}  <span className="property">align-self</span>: <span className="value">{p.alignSelf}</span>;</>}
                        {'\n'}{'}'}
                        {'\n'}{'\n'}
                      </span>
                    )
                  })
                ) : (
                  <>
                    <span className="comment">/* Individual grid-item overrides */</span>
                    {'\n'}<span className="comment">/* e.g. .grid-item-1 {'{ grid-column: span 2; }'} */</span>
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

// Subcomponent that overlay line markers at track junctions
function GridLinesOverlay({ containerEl, customColumns, customRows }) {
  const [colsCoords, setColsCoords] = useState([])
  const [rowsCoords, setRowsCoords] = useState([])

  // Calculate junctions of tracks using client dimensions
  const calculateJunctions = () => {
    if (!containerEl) return
    const rect = containerEl.getBoundingClientRect()

    // Query positions of child items. If they exist, we can use their coordinate lines.
    // If they don't, we can simulate them based on column count if standard.
    const itemsEl = containerEl.querySelectorAll('.box-item')
    if (itemsEl.length === 0) return

    // Collect distinct X and Y coordinates (starts and ends) of all boxes, relative to the container
    const xCoordsSet = new Set()
    const yCoordsSet = new Set()
    
    // Always include container edges (0 and width/height)
    xCoordsSet.add(0)
    xCoordsSet.add(rect.width)
    yCoordsSet.add(0)
    yCoordsSet.add(rect.height)

    itemsEl.forEach(el => {
      const boxRect = el.getBoundingClientRect()
      const xStart = boxRect.left - rect.left
      const xEnd = boxRect.right - rect.left
      const yStart = boxRect.top - rect.top
      const yEnd = boxRect.bottom - rect.top

      // Add with rounding to cluster together small decimal differences (caused by gaps/borders)
      xCoordsSet.add(Math.round(xStart))
      xCoordsSet.add(Math.round(xEnd))
      yCoordsSet.add(Math.round(yStart))
      yCoordsSet.add(Math.round(yEnd))
    })

    // Sort coordinates ascending
    const sortedX = Array.from(xCoordsSet).sort((a, b) => a - b)
    const sortedY = Array.from(yCoordsSet).sort((a, b) => a - b)

    // Filter coordinates that are too close (e.g. within 15px, which represents gaps) to avoid duplicate lines
    const filterCoords = (arr) => {
      const result = []
      for (let i = 0; i < arr.length; i++) {
        if (i === 0 || arr[i] - arr[i - 1] > 15) {
          result.push(arr[i])
        }
      }
      return result
    }

    const colLines = filterCoords(sortedX)
    const rowLines = filterCoords(sortedY)

    setColsCoords(colLines)
    setRowsCoords(rowLines)
  }

  // Recalculate on container resize or change in template
  useEffect(() => {
    calculateJunctions()
    
    const resizeObserver = new ResizeObserver(() => {
      calculateJunctions()
    })
    resizeObserver.observe(containerEl)

    // Also poll slightly after renders to catch transition layout shifts
    const timer = setTimeout(calculateJunctions, 150)

    return () => {
      resizeObserver.disconnect()
      clearTimeout(timer)
    }
  }, [containerEl, customColumns, customRows])

  return (
    <div className="grid-lines-overlay">
      {/* Column Line Numbers (drawn horizontally along the top) */}
      {colsCoords.map((x, idx) => {
        const lineNum = idx + 1
        const negLineNum = -(colsCoords.length - idx)

        return (
          <div key={`col-line-${idx}`} style={{ position: 'absolute', left: `${x}px`, top: '0', bottom: '0', borderLeft: '1px dashed rgba(139, 92, 246, 0.45)' }}>
            {/* Top Label */}
            <span 
              className="grid-line-label" 
              style={{ top: '-15px' }}
              title={`Line ${lineNum} / ${negLineNum}`}
            >
              {lineNum}
            </span>
            {/* Bottom Label (Negative) */}
            <span 
              className="grid-line-label neg" 
              style={{ bottom: '-15px', top: 'auto' }}
              title={`Line ${negLineNum}`}
            >
              {negLineNum}
            </span>
          </div>
        )
      })}

      {/* Row Line Numbers (drawn vertically along the left) */}
      {rowsCoords.map((y, idx) => {
        const lineNum = idx + 1
        const negLineNum = -(rowsCoords.length - idx)

        return (
          <div key={`row-line-${idx}`} style={{ position: 'absolute', top: `${y}px`, left: '0', right: '0', borderTop: '1px dashed rgba(139, 92, 246, 0.45)' }}>
            {/* Left Label */}
            <span 
              className="grid-line-label" 
              style={{ left: '-15px' }}
              title={`Line ${lineNum} / ${negLineNum}`}
            >
              {lineNum}
            </span>
            {/* Right Label (Negative) */}
            <span 
              className="grid-line-label neg" 
              style={{ right: '-15px', left: 'auto' }}
              title={`Line ${negLineNum}`}
            >
              {negLineNum}
            </span>
          </div>
        )
      })}
    </div>
  )
}
