'use client';

import { useState, useEffect } from 'react';
import { getEvents, getEventsSummary, clearEvents, exportEvents } from '@clicky/lib/tracker';
import styles from './analytics.module.css';

export default function AnalyticsDashboard() {
  const [events, setEvents] = useState([]);
  const [summary, setSummary] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [filterSection, setFilterSection] = useState('all');

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setEvents(getEvents());
    setSummary(getEventsSummary());
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all analytics data?')) {
      clearEvents();
      refreshData();
    }
  };

  const handleExport = () => {
    exportEvents();
  };

  const filteredEvents =
    filterSection === 'all'
      ? events
      : events.filter((e) => e.section === filterSection);

  const sections = summary ? Object.keys(summary.bySection) : [];

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerLeft}>
            <h1 className={styles.title}>
              <span className={styles.titleIcon}>📊</span>
              IDBI Bank Analytics Dashboard
            </h1>
            <p className={styles.subtitle}>
              User activity tracking for AI-driven persona analysis
            </p>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.btnRefresh} onClick={refreshData}>
              🔄 Refresh
            </button>
            <button className={styles.btnExport} onClick={handleExport}>
              📥 Export JSON
            </button>
            <button className={styles.btnClear} onClick={handleClear}>
              🗑️ Clear Data
            </button>
            <a href="/" className={styles.btnBack}>
              ← Back to Site
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{summary?.total || 0}</div>
            <div className={styles.statLabel}>Total Events</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>
              {summary ? Object.keys(summary.bySection).length : 0}
            </div>
            <div className={styles.statLabel}>Sections Interacted</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>
              {summary ? Object.keys(summary.byCategory).length : 0}
            </div>
            <div className={styles.statLabel}>Categories</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>
              {summary ? Object.keys(summary.byAction).length : 0}
            </div>
            <div className={styles.statLabel}>Unique Actions</div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {['overview', 'events', 'sections', 'actions'].map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {activeTab === 'overview' && summary && (
            <div className={styles.overviewGrid}>
              {/* By Section */}
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Events by Section</h3>
                <div className={styles.barChart}>
                  {Object.entries(summary.bySection)
                    .sort(([, a], [, b]) => b - a)
                    .map(([section, count]) => (
                      <div key={section} className={styles.barRow}>
                        <span className={styles.barLabel}>{section}</span>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFill}
                            style={{
                              width: `${(count / summary.total) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className={styles.barCount}>{count}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* By Event Type */}
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Events by Type</h3>
                <div className={styles.barChart}>
                  {Object.entries(summary.byEvent)
                    .sort(([, a], [, b]) => b - a)
                    .map(([type, count]) => (
                      <div key={type} className={styles.barRow}>
                        <span className={styles.barLabel}>{type}</span>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFillAlt}
                            style={{
                              width: `${(count / summary.total) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className={styles.barCount}>{count}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* By Category */}
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Events by Category</h3>
                <div className={styles.barChart}>
                  {Object.entries(summary.byCategory)
                    .sort(([, a], [, b]) => b - a)
                    .map(([cat, count]) => (
                      <div key={cat} className={styles.barRow}>
                        <span className={styles.barLabel}>{cat}</span>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFillGold}
                            style={{
                              width: `${(count / summary.total) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className={styles.barCount}>{count}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div>
              <div className={styles.filterRow}>
                <label className={styles.filterLabel}>Filter by section:</label>
                <select
                  value={filterSection}
                  onChange={(e) => setFilterSection(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">All Sections</option>
                  {sections.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <span className={styles.filterCount}>
                  {filteredEvents.length} events
                </span>
              </div>
              <div className={styles.eventsTable}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Event</th>
                      <th>Section</th>
                      <th>Category</th>
                      <th>Action</th>
                      <th>Label</th>
                      <th>Viewport</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEvents
                      .slice()
                      .reverse()
                      .slice(0, 100)
                      .map((event, i) => (
                        <tr key={i}>
                          <td className={styles.tdTime}>
                            {new Date(event.timestamp).toLocaleTimeString()}
                          </td>
                          <td>
                            <span className={`${styles.badge} ${styles[`badge_${event.event}`]}`}>
                              {event.event}
                            </span>
                          </td>
                          <td>{event.section}</td>
                          <td>{event.category}</td>
                          <td className={styles.tdAction}>{event.action}</td>
                          <td className={styles.tdLabel}>{event.label}</td>
                          <td>{event.viewport}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'sections' && summary && (
            <div className={styles.detailGrid}>
              {Object.entries(summary.bySection)
                .sort(([, a], [, b]) => b - a)
                .map(([section, count]) => (
                  <div key={section} className={styles.detailCard}>
                    <div className={styles.detailHeader}>
                      <h4>{section}</h4>
                      <span className={styles.detailCount}>{count} events</span>
                    </div>
                    <div className={styles.detailBar}>
                      <div
                        className={styles.detailFill}
                        style={{ width: `${(count / summary.total) * 100}%` }}
                      ></div>
                    </div>
                    <p className={styles.detailPercent}>
                      {((count / summary.total) * 100).toFixed(1)}% of total
                    </p>
                  </div>
                ))}
            </div>
          )}

          {activeTab === 'actions' && summary && (
            <div className={styles.detailGrid}>
              {Object.entries(summary.byAction)
                .sort(([, a], [, b]) => b - a)
                .map(([action, count]) => (
                  <div key={action} className={styles.detailCard}>
                    <div className={styles.detailHeader}>
                      <h4>{action}</h4>
                      <span className={styles.detailCount}>{count}</span>
                    </div>
                    <div className={styles.detailBar}>
                      <div
                        className={styles.detailFillAlt}
                        style={{ width: `${(count / summary.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {(!summary || summary.total === 0) && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📭</div>
              <h3>No Analytics Data Yet</h3>
              <p>
                Visit the <a href="/">homepage</a> and interact with elements.
                Events will be tracked automatically.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
