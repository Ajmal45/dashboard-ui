import React from "react";
import { useState } from 'react';
import "./App.css";

const menuItems = [
  'Overview',
  'Statistics',
  'Users',
  'Products',
  'Orders',
  'Payments',
  'Reports',
];

const summaryCards = [
  { value: '58%', title: 'Total Number of Transactions', delta: '10%', color: 'blue' },
  { value: '64%', title: 'Total Number of Income', delta: '18%', color: 'green' },
  { value: '60%', title: 'Total Number of Users', delta: '12%', color: 'teal' },
];

const monthlyBars = [19, 15, 24, 9, 11, 10, 18, 19, 12, 12, 17, 23];
const donutData = [
  { label: 'Gadget Branding', value: 54, color: '#5b8def' },
  { label: 'Souvenir Gift Products', value: 30, color: '#6fe0db' },
  { label: 'Advertisement & Influencer', value: 26, color: '#ea5c67' },
];
const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Icon({ type }) {
  const icons = {
    shield: '🛡',
    home: '⌂',
    chart: '▥',
    user: '◌',
    box: '⬚',
    bag: '◫',
    wallet: '▣',
    report: '◧',
    bell: '◌',
    logout: '↪',
    plus: '+',
    search: '⌕',
    menu: '☰',
  };

  return <span className="icon">{icons[type] ?? '•'}</span>;
}

function ProgressRing({ value, color }) {
  return (
    <div
      className={`progress-ring ${color}`}
      style={{ '--value': `${value}` }}
      aria-label={`${value} percent`}
    >
      <span>{value}%</span>
    </div>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const donutGradient = `conic-gradient(
    ${donutData[0].color} 0 49%,
    ${donutData[1].color} 49% 76%,
    ${donutData[2].color} 76% 100%
  )`;

  return (
    <div className="page-shell">
      <div className="bg-shape bg-shape-left" />
      <div className="bg-shape bg-shape-right" />
      {isSidebarOpen && (
        <button
          className="sidebar-overlay"
          type="button"
          aria-label="Close menu"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="dashboard-layout">
        <aside className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
          <div className="brand">
            <div className="brand-mark">
              <Icon type="shield" />
            </div>
            <div>
              <h1>Dashboard</h1>
            </div>
          </div>

          <nav className="sidebar-nav">
            {menuItems.map((item, index) => (
              <button
                key={item}
                className={`nav-item ${index === 0 ? 'active' : ''}`}
                type="button"
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon
                  type={
                    ['home', 'chart', 'user', 'box', 'bag', 'wallet', 'report'][index]
                  }
                />
                <span>{item}</span>
              </button>
            ))}
          </nav>

          <button className="logout-btn" type="button" onClick={() => setIsSidebarOpen(false)}>
            <Icon type="logout" />
            <span>Logout</span>
          </button>
        </aside>

        <section className="content-panel">
          <header className="topbar">
            <button
              className="mobile-menu"
              type="button"
              aria-label="Open menu"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Icon type="menu" />
            </button>

            <button className="action-btn primary" type="button">
              <Icon type="plus" />
              <span>Add New</span>
            </button>

            <label className="searchbar">
              <Icon type="search" />
              <input type="text" placeholder="Search..." />
            </label>

            <div className="topbar-spacer" />

            <div className="profile-meta">
              <div className="profile-text">
                <strong>AJMAL M A</strong>
                <span>Admin</span>
              </div>
              <div className="avatar">AJ</div>
            </div>

            <button className="icon-btn" type="button" aria-label="Notifications">
              <Icon type="bell" />
            </button>
          </header>

          <section className="summary-grid">
            {summaryCards.map((card) => (
              <article className="summary-card" key={card.title}>
                <ProgressRing value={parseInt(card.value, 10)} color={card.color} />
                <div className="summary-copy">
                  <h2>{card.title}</h2>
                  <p>{card.delta} <span className="sparkline" /></p>
                </div>
              </article>
            ))}
          </section>

          <section className="analytics-grid">
            <article className="panel large-panel">
              <div className="panel-head">
                <div>
                  <h3>Acquisition Number Change Per Month in 2020 Years</h3>
                </div>
                <div className="legend">
                  <span><i className="dot income" /> Income</span>
                  <span><i className="dot users" /> Users</span>
                </div>
              </div>

              <div className="bar-chart" aria-label="Monthly acquisition chart">
                {monthlyBars.map((bar, index) => (
                  <div className="bar-group" key={index}>
                    <div className="bar-track">
                      <span className="bar income-bar" style={{ height: `${bar * 4}px` }} />
                      <span
                        className="bar user-bar"
                        style={{ height: `${Math.max(20, bar * 2.6)}px` }}
                      />
                    </div>
                    <small>{monthLabels[index]}</small>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel donut-panel">
              <div className="panel-head">
                <h3>Product Sale Chart</h3>
              </div>

              <div className="donut-wrap">
                <div className="donut-chart" style={{ background: donutGradient }}>
                  <div className="donut-hole" />
                </div>
                <div className="donut-stats">
                  <span className="label-top red">26%</span>
                  <span className="label-right blue">54%</span>
                  <span className="label-left teal">30%</span>
                </div>
              </div>

              <div className="donut-legend">
                {donutData.map((item) => (
                  <div key={item.label} className="legend-row">
                    <i className="dot" style={{ backgroundColor: item.color }} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel mini-panel">
              <div className="panel-head">
                <h3>Live Transactions</h3>
                <button type="button" className="more-btn">•••</button>
              </div>
              <div className="transaction-list">
                <div className="transaction-row">
                  <span>Modern Chair</span>
                  <strong>$420</strong>
                </div>
                <div className="transaction-row">
                  <span>Agency Package</span>
                  <strong>$1,280</strong>
                </div>
                <div className="transaction-row">
                  <span>Annual License</span>
                  <strong>$860</strong>
                </div>
              </div>
            </article>

            <article className="panel mini-panel compact">
              <div className="panel-head">
                <h3>Customer Buyers</h3>
                <span className="muted">Descending</span>
              </div>
              <div className="buyer-pill">1,284 active customers</div>
            </article>
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;
