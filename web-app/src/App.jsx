import { useEffect, useState } from 'react'
import './App.css'

const icons = {
  grid: '▦',
  branches: '⌂',
  users: '♙',
  box: '▣',
  store: '▤',
  chart: '▥',
  settings: '⚙',
  search: '⌕',
  bell: '◯',
  logout: '↪',
  menu: '☰',
  orders: '▤',
  invoice: '▧',
  message: '○',
  pin: '⌖',
  phone: '☎',
  mail: '✉',
  eye: '◉',
  calendar: '□',
  arrow: '→',
  plus: '+',
  close: '×',
}

const superAdminNav = [
  ['dashboard', 'Dashboard', 'grid'],
  ['branches', 'Branches', 'branches'],
  ['users', 'Users', 'users'],
  ['inventory', 'Inventory', 'box'],
  ['franchisees', 'Franchisees', 'store'],
  ['reports', 'Reports', 'chart'],
  ['settings', 'Settings', 'settings'],
]

const branchOwnerNav = [
  ['dashboard', 'Dashboard', 'grid'],
  ['inventory', 'Inventory', 'box'],
  ['orders', 'Orders', 'orders'],
  ['sellers', 'Sellers', 'users'],
  ['reports', 'Reports', 'chart'],
  ['settings', 'Settings', 'settings'],
]

const sellerNav = [
  ['dashboard', 'Dashboard', 'grid'],
  ['orders', 'Orders', 'orders'],
  ['inventory', 'Inventory', 'box'],
  ['messages', 'Messages', 'message'],
  ['profile', 'My Profile', 'users'],
]

function Icon({ name }) {
  return <span className="icon" aria-hidden="true">{icons[name] || '○'}</span>
}

function Logo({ compact = false }) {
  return (
    <div className={`logo ${compact ? 'logo-compact' : ''}`}>
      <div className="logo-mark">J</div>
      <div>
        <strong>JIOMS</strong>
        {!compact && <small>Inventory & Order System</small>}
      </div>
    </div>
  )
}

function StatCard({ label, value, change, tone = 'neutral' }) {
  return (
    <article className="stat-card">
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
      <span className={`trend ${tone}`}>{change}</span>
    </article>
  )
}

function Table({ columns, rows, actions = true }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => <th key={column}>{column}</th>)}
            {actions && <th aria-label="Actions"></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  {cellIndex === 0 ? <strong>{cell}</strong> : cell}
                </td>
              ))}
              {actions && <td><button className="icon-button" aria-label="More options">•••</button></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PublicHeader({ onLogin }) {
  return (
    <header className="public-header">
      <Logo />
      <nav aria-label="Public navigation">
        <a href="#home">Home</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <button className="primary-button small" onClick={onLogin}>Sign In</button>
    </header>
  )
}

function PublicPage({ onLogin }) {
  const [active, setActive] = useState('home')
  return (
    <div className="public-shell">
      <PublicHeader onLogin={onLogin} />
      <main>
        {active === 'home' && (
          <section className="hero-section">
            <div>
              <span className="eyebrow">Integrated Operations</span>
              <h1>Manage inventory.<br />Grow every branch.</h1>
              <p>JIOMS gives businesses one clear view of inventory, orders, sellers, and branch performance.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => setActive('contact')}>Contact Sales</button>
                <button className="secondary-button" onClick={() => setActive('about')}>Learn More</button>
              </div>
            </div>
            <div className="wireframe-panel">
              <div className="panel-top">
                <span>Inventory overview</span>
                <span className="dots">•••</span>
              </div>
              <div className="mini-stats">
                <div><small>Stock value</small><strong>₱284,500</strong></div>
                <div><small>Low stock</small><strong>18</strong></div>
              </div>
              <div className="bar-chart">
                {[45, 62, 38, 74, 58, 88, 68].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </section>
        )}
        {active === 'about' && (
          <section className="content-section">
            <span className="eyebrow">About JIOMS</span>
            <h1>One system for connected operations.</h1>
            <div className="feature-grid">
              <article><Icon name="box" /><h3>Inventory Control</h3><p>Monitor stock levels and movements across every branch.</p></article>
              <article><Icon name="store" /><h3>Branch Management</h3><p>Give franchisees and branch owners the tools they need.</p></article>
              <article><Icon name="chart" /><h3>Business Reports</h3><p>Turn operational activity into clear business insights.</p></article>
            </div>
          </section>
        )}
        {active === 'contact' && (
          <section className="content-section contact-layout">
            <div>
              <span className="eyebrow">Contact Us</span>
              <h1>Let’s discuss your operations.</h1>
              <p>Send an inquiry and our team will get back to you.</p>
              <div className="contact-details">
                <p><Icon name="mail" /> hello@jioms.com</p>
                <p><Icon name="phone" /> +63 900 000 0000</p>
                <p><Icon name="pin" /> Manila, Philippines</p>
              </div>
            </div>
            <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
              <label>Name<input placeholder="Enter full name" /></label>
              <label>Email<input type="email" placeholder="Enter email address" /></label>
              <label>Message<textarea placeholder="How can we help?" /></label>
              <button className="primary-button" type="submit">Send Inquiry</button>
            </form>
          </section>
        )}
      </main>
      <footer>
        <Logo compact />
        <span>© 2027 JIOMS</span>
      </footer>
    </div>
  )
}

function LoginPage({ onLogin, onBack }) {
  const [role, setRole] = useState('super')
  const [showPassword, setShowPassword] = useState(false)
  const [forgotPassword, setForgotPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  if (forgotPassword) {
    return (
      <main className="login-shell">
        <section className="login-brand">
          <Logo />
          <div><span className="eyebrow">Account recovery</span><h1>Reset your password.</h1><p>Enter your account email and we’ll send a secure reset link.</p></div>
        </section>
        <section className="login-panel">
          <button className="text-button back-button" onClick={() => setForgotPassword(false)}>← Back to login</button>
          {resetSent ? (
            <div className="result-state">
              <div className="result-icon">✓</div>
              <h2>Reset request sent</h2>
              <p>Check your email for instructions to recover your account.</p>
              <button className="primary-button" onClick={() => { setResetSent(false); setForgotPassword(false) }}>Return to login</button>
            </div>
          ) : (
            <form className="login-form" onSubmit={(event) => { event.preventDefault(); setResetSent(true) }}>
              <h2>Forgot password?</h2>
              <p>We will send a password reset link to your account email.</p>
              <label>Email address<input type="email" required defaultValue="admin@jioms.com" /></label>
              <button className="primary-button" type="submit">Send reset link</button>
            </form>
          )}
        </section>
      </main>
    )
  }

  return (
    <main className="login-shell">
      <section className="login-brand">
        <Logo />
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Operations, organized.</h1>
          <p>Sign in to manage inventory and monitor your business.</p>
        </div>
      </section>
      <section className="login-panel">
        <button className="text-button back-button" onClick={onBack}>← Back to website</button>
        <form className="login-form" onSubmit={(event) => { event.preventDefault(); onLogin(role) }}>
          <h2>Sign in</h2>
          <p>Enter your account details to continue.</p>
          <label>Account role
            <select value={role} onChange={(event) => setRole(event.target.value)}>
              <option value="super">Super Admin</option>
              <option value="branch">Branch Owner</option>
              <option value="seller">Franchisee / Seller</option>
            </select>
          </label>
          <label>Email address<input type="email" defaultValue="admin@jioms.com" /></label>
          <label>Password<div className="password-field"><input type={showPassword ? 'text' : 'password'} defaultValue="jiomsdemo" /><button type="button" aria-label="Show password" onClick={() => setShowPassword((value) => !value)}><Icon name="eye" /></button></div></label>
          <div className="form-options"><label className="checkbox-label"><input type="checkbox" /> Remember me</label><button type="button" className="text-button" onClick={() => setForgotPassword(true)}>Forgot password?</button></div>
          <button className="primary-button" type="submit">Sign In</button>
        </form>
      </section>
    </main>
  )
}

function Sidebar({ role, active, setActive, open, setOpen }) {
  const navigation = role === 'branch' ? branchOwnerNav : role === 'seller' ? sellerNav : superAdminNav
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <Logo compact />
      <nav>
        {navigation.map(([id, label, icon]) => (
          <button key={id} className={active === id ? 'active' : ''} onClick={() => { setActive(id); setOpen(false) }}>
            <Icon name={icon} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <button className="sidebar-logout"><Icon name="logout" /><span>Logout</span></button>
    </aside>
  )
}

function Dashboard({ role, setActive }) {
  const isBranch = role === 'branch'
  const branchRows = [
    ['B-001', 'Main Branch', 'Metro Manila', '18', 'Active'],
    ['B-002', 'North Branch', 'Quezon City', '12', 'Active'],
    ['B-003', 'South Branch', 'Cavite', '9', 'Active'],
    ['B-004', 'West Branch', 'Pasig', '14', 'Pending'],
  ]
  return (
    <div className="dashboard">
      <div className="page-heading">
        <div><span className="eyebrow">Overview</span><h1>{isBranch ? 'Branch Dashboard' : 'Super Admin Dashboard'}</h1></div>
        <button className="primary-button"><Icon name="plus" /> Add {isBranch ? 'Product' : 'Branch'}</button>
      </div>
      <section className="stats-grid">
        <StatCard label={isBranch ? 'Today’s Sales' : 'Total Sales'} value={isBranch ? '₱84,250' : '₱1,284,500'} change="+12.5%" tone="positive" />
        <StatCard label={isBranch ? 'Orders Today' : 'Active Branches'} value={isBranch ? '126' : '24'} change="+8.2%" tone="positive" />
        <StatCard label="Low Stock Items" value="18" change="+3" tone="warning" />
        <StatCard label={isBranch ? 'Active Sellers' : 'Registered Users'} value={isBranch ? '32' : '1,842'} change="+5.1%" tone="positive" />
      </section>
      <section className="dashboard-grid">
        <article className="panel sales-panel">
          <div className="panel-header"><div><h2>Sales Overview</h2><p>Last 7 days</p></div><select><option>This week</option></select></div>
          <div className="chart-area">
            <div className="chart-y"><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div>
            <div className="chart-bars">
              {[48, 64, 52, 78, 68, 88, 74].map((height, index) => (
                <div key={index}><span style={{ height: `${height}%` }} /><small>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][index]}</small></div>
              ))}
            </div>
          </div>
        </article>
        <article className="panel activity-panel">
          <div className="panel-header"><div><h2>Recent Activity</h2><p>Latest updates</p></div></div>
          <div className="activity-list">
            {[
              ['box', 'New stock received', 'B-001 · 24 items', '10 min'],
              ['orders', 'Order #1048 completed', '₱12,500', '32 min'],
              ['users', 'Seller account created', 'Maria Santos', '1 hr'],
              ['invoice', 'Low stock alert', 'Rice 25kg', '2 hrs'],
            ].map(([icon, title, detail, time]) => (
              <div className="activity-item" key={title}>
                <span className="activity-icon"><Icon name={icon} /></span>
                <div><strong>{title}</strong><p>{detail}</p></div><time>{time}</time>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="panel table-panel">
        <div className="panel-header">
          <div><h2>{isBranch ? 'Recent Orders' : 'Branch Performance'}</h2><p>{isBranch ? 'Latest transactions' : 'Current branch status'}</p></div>
          <button className="text-button" onClick={() => setActive(isBranch ? 'orders' : 'branches')}>View all <Icon name="arrow" /></button>
        </div>
        {isBranch ? (
          <Table columns={['Order', 'Customer', 'Items', 'Total', 'Status']} rows={[
            ['#1048', 'Juan Dela Cruz', '4', '₱12,500', 'Completed'],
            ['#1047', 'Ana Reyes', '2', '₱6,280', 'Completed'],
            ['#1046', 'Mark Lopez', '7', '₱18,940', 'Processing'],
          ]} />
        ) : (
          <Table columns={['Branch ID', 'Branch', 'Location', 'Sellers', 'Status']} rows={branchRows} />
        )}
      </section>
    </div>
  )
}

function RecordsPage({ active }) {
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState('')
  const config = {
    branches: ['Branches', ['Branch ID', 'Name', 'Location', 'Manager', 'Status'], [['B-001','Main Branch','Metro Manila','R. Garcia','Active'],['B-002','North Branch','Quezon City','L. Cruz','Active'],['B-003','South Branch','Cavite','A. Reyes','Pending']]],
    users: ['Users', ['User ID', 'Name', 'Email', 'Role', 'Status'], [['U-001','Maria Santos','maria@jioms.com','Branch Owner','Active'],['U-002','Juan Dela Cruz','juan@jioms.com','Seller','Active'],['U-003','Ana Reyes','ana@jioms.com','Seller','Inactive']]],
    inventory: ['Inventory', ['SKU', 'Product', 'Category', 'Stock', 'Status'], [['SKU-001','Premium Rice','Grains','284','In Stock'],['SKU-002','Cooking Oil','Condiments','42','Low Stock'],['SKU-003','Brown Sugar','Ingredients','156','In Stock']]],
    franchisees: ['Franchisees', ['ID', 'Franchisee', 'Branch', 'Owner', 'Status'], [['F-001','North Market','North Branch','L. Cruz','Active'],['F-002','Metro Central','Main Branch','R. Garcia','Active'],['F-003','South Store','South Branch','A. Reyes','Review']]],
    orders: ['Orders', ['Order', 'Customer', 'Items', 'Total', 'Status'], [['#1048','Juan Dela Cruz','4','₱12,500','Completed'],['#1047','Ana Reyes','2','₱6,280','Completed'],['#1046','Mark Lopez','7','₱18,940','Processing']]],
    sellers: ['Sellers', ['Seller ID', 'Name', 'Branch', 'Sales', 'Status'], [['S-001','Maria Santos','Main Branch','₱84,250','Active'],['S-002','Juan Dela Cruz','Main Branch','₱72,180','Active'],['S-003','Ana Reyes','North Branch','₱59,420','Active']]],
    reports: ['Reports', ['Report', 'Period', 'Generated By', 'Status', ''], [['Sales Summary','Jan 2027','System','Ready',''],['Inventory Movement','Jan 2027','System','Ready',''],['Seller Performance','Jan 2027','Maria Santos','Processing','']]],
    settings: ['Settings', ['Setting', 'Value', 'Updated By', 'Date', ''], [['Business Name','JIOMS Retail','Admin','Jan 2, 2027',''],['Tax Rate','12%','Admin','Jan 2, 2027',''],['Notification Email','ops@jioms.com','Admin','Jan 5, 2027','']]],
    messages: ['Messages', ['Conversation', 'Subject', 'Customer', 'Updated', 'Status'], [['C-1048','Stock availability','Juan Dela Cruz','10 min ago','Unread'],['C-1047','Order update','Ana Reyes','32 min ago','Read'],['C-1046','Delivery inquiry','Mark Lopez','1 hr ago','Read']]],
    profile: ['My Profile', ['Field', 'Information', 'Visibility', 'Last Updated', ''], [['Full name','Maria Santos','Private','Jan 2, 2027',''],['Email','maria@jioms.com','Private','Jan 2, 2027',''],['Branch','Main Branch','Team','Jan 2, 2027','']]],
  }
  const [title, columns, rows] = config[active] || ['Dashboard', [], []]
  const visibleRows = rows.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="dashboard">
      <div className="page-heading">
        <div><span className="eyebrow">Management</span><h1>{title}</h1></div>
        <button className="primary-button" onClick={() => setShowForm(true)}><Icon name="plus" /> {active === 'profile' ? 'Edit Profile' : `Add ${title.replace(/s$/, '')}`}</button>
      </div>
      <section className="panel table-panel records-panel">
        <div className="table-toolbar">
          <div className="search-box"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}`} /></div>
          <button className="secondary-button"><Icon name="calendar" /> Filter</button>
        </div>
        <Table columns={columns} rows={visibleRows} />
      </section>
      {showForm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowForm(false) }}>
          <form className="modal-card" onSubmit={(event) => { event.preventDefault(); setShowForm(false); setToast(`${title} saved successfully`) }}>
            <div className="modal-heading"><div><span className="eyebrow">Management</span><h2>{active === 'profile' ? 'Edit profile' : `Add ${title.replace(/s$/, '')}`}</h2></div><button type="button" className="icon-button" onClick={() => setShowForm(false)} aria-label="Close">×</button></div>
            <div className="form-grid">
              <label>{active === 'profile' ? 'Full name' : 'Name'}<input required defaultValue={active === 'profile' ? 'Maria Santos' : ''} placeholder={`Enter ${title.toLowerCase()}`} /></label>
              {active === 'profile' ? (
                <>
                  <label>Email address<input type="email" required defaultValue="maria@jioms.com" /></label>
                  <label>Phone number<input type="tel" defaultValue="+63 900 000 0000" /></label>
                </>
              ) : (
                <>
                  <label>Category<select defaultValue="General"><option>General</option><option>Inventory</option><option>Operations</option></select></label>
                  <label>Status<select defaultValue="Active"><option>Active</option><option>Pending</option><option>Inactive</option></select></label>
                </>
              )}
            </div>
            <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="primary-button">Save changes</button></div>
          </form>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}<button onClick={() => setToast('')} aria-label="Dismiss">×</button></div>}
    </div>
  )
}

function App() {
  const [view, setView] = useState('public')
  const [role, setRole] = useState('super')
  const [active, setActive] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  useEffect(() => {
    const closePanels = (event) => {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        setNotificationsOpen(false)
      }
    }
    window.addEventListener('keydown', closePanels)
    return () => window.removeEventListener('keydown', closePanels)
  }, [])

  if (view === 'public') return <PublicPage onLogin={() => setView('login')} />
  if (view === 'login') return <LoginPage onBack={() => setView('public')} onLogin={(selectedRole) => { setRole(selectedRole); setActive('dashboard'); setView('app') }} />

  return (
    <div className="app-shell">
      <Sidebar role={role} active={active} setActive={setActive} open={sidebarOpen} setOpen={setSidebarOpen} />
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <main className="main-content">
        <header className="desktop-header">
          <button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
          <div className="global-search"><Icon name="search" /><input placeholder="Search anything..." /></div>
          <div className="header-actions">
            <div className="header-popover-wrap">
              <button className="notification-button" aria-label="Notifications" onClick={() => { setNotificationsOpen((value) => !value); setProfileOpen(false) }}><Icon name="bell" /><span /></button>
              {notificationsOpen && (
                <div className="header-popover notifications-popover">
                  <h3>Notifications</h3>
                  <button><strong>Low stock alert</strong><span>Cooking Oil · 42 units left</span></button>
                  <button><strong>New order received</strong><span>Order #1048 · ₱12,500</span></button>
                  <button><strong>Branch report ready</strong><span>January performance summary</span></button>
                </div>
              )}
            </div>
            <div className="header-popover-wrap">
            <button className="profile-button" onClick={() => { setProfileOpen((value) => !value); setNotificationsOpen(false) }}>
              <span className="avatar">{role === 'seller' ? 'MS' : role === 'branch' ? 'RA' : 'RA'}</span>
              <span><strong>{role === 'seller' ? 'Maria Santos' : role === 'branch' ? 'Ramon Alvarez' : 'Roberto Aquino'}</strong><small>{role === 'seller' ? 'Franchisee / Seller' : role === 'branch' ? 'Branch Owner' : 'Super Admin'}</small></span>
            </button>
              {profileOpen && (
                <div className="header-popover profile-popover">
                  <button onClick={() => { setActive('profile'); setProfileOpen(false) }}>My Profile</button>
                  <button onClick={() => { setActive('settings'); setProfileOpen(false) }}>Account Settings</button>
                  <button onClick={() => setView('public')}>Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </header>
        {active === 'dashboard'
          ? <Dashboard role={role} setActive={setActive} />
          : <RecordsPage active={active} />}
      </main>
    </div>
  )
}

export default App
