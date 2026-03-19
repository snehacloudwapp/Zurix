import React, { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom';
import "../dashboard-analytics/DashboardAnalytics.css"
import DashboardTable from '../../../component/sections/recentLink/DashboardTable';
const DashboardAnalytics = () => {
  const { setHeaderData } = useOutletContext();

  useEffect(() => {
    setHeaderData({
      titel: " Analytics",
      btnlable: "Create Link",
      showButton: true,
      showDropdown: false,
    });
  }, []);

  const metricsData = [
    {
      id: 1,
      label: "Total Clicks",
      value: "24,856",
      change: "+12.5%",
      changeType: "positive",
      iconClass: "clicks",
      svg: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      ),
    },
    {
      id: 2,
      label: "Active Links",
      value: "156",
      change: "+8",
      changeType: "positive",
      iconClass: "links",
      svg: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
    },
    {
      id: 3,
      label: "QR Scans",
      value: "8,432",
      change: "+23.1%",
      changeType: "positive",
      iconClass: "scans",
      svg: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <path d="M14 14h7v7h-7z" />
        </svg>
      ),
    },
    {
      id: 4,
      label: "Page Views",
      value: "12,945",
      change: "-3.2%",
      changeType: "negative",
      iconClass: "pages",
      svg: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      ),
    },
  ];
  const topLinksData = [
    {
      link: "zurix.io/summer26",
      clicks: "5,234",
      unique: "4,128",
      ctr: "18.5%",
      trend: "12%",
      trendType: "up",
    },
    {
      link: "zurix.io/promo",
      clicks: "3,892",
      unique: "3,245",
      ctr: "15.2%",
      trend: "8%",
      trendType: "up",
    },
    {
      link: "zurix.io/webinar",
      clicks: "2,156",
      unique: "1,987",
      ctr: "22.1%",
      trend: "3%",
      trendType: "down",
    },
    {
      link: "zurix.io/docs",
      clicks: "1,845",
      unique: "1,523",
      ctr: "12.8%",
      trend: "5%",
      trendType: "up",
    },
  ];

  return (
    <>
      <section class="analytics-overview">

        <div className="metrics-grid">
          {metricsData.map((metric) => (
            <div className="metric-card" key={metric.id}>
              <div className={`metric-icon ${metric.iconClass}`}>
                {metric.svg}
              </div>

              <div className="metric-content">
                <span className="metric-label">{metric.label}</span>
                <span className="metric-value">{metric.value}</span>
                <span className={`metric-change ${metric.changeType}`}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="analytics-charts">
        <div className="chart-row">

          {/* Click Trends */}
          <div className="card chart-card">
            <div className="card-header">
              <h3>Click Trends</h3>
            </div>

            <div className="card-body">
              <div className="chart-placeholder">
                <div className="chart-bars">
                  <div className="chart-bar" style={{ height: "60%" }}>
                    <span>Mon</span>
                  </div>
                  <div className="chart-bar" style={{ height: "80%" }}>
                    <span>Tue</span>
                  </div>
                  <div className="chart-bar" style={{ height: "45%" }}>
                    <span>Wed</span>
                  </div>
                  <div className="chart-bar" style={{ height: "90%" }}>
                    <span>Thu</span>
                  </div>
                  <div className="chart-bar" style={{ height: "70%" }}>
                    <span>Fri</span>
                  </div>
                  <div className="chart-bar" style={{ height: "55%" }}>
                    <span>Sat</span>
                  </div>
                  <div className="chart-bar" style={{ height: "40%" }}>
                    <span>Sun</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Countries */}
          <div className="card chart-card">
            <div className="card-header">
              <h3>Top Countries</h3>
            </div>

            <div className="card-body">
              <div className="country-list">

                <div className="country-item">
                  <span className="country-name">United States</span>
                  <div className="country-bar">
                    <div className="bar-fill" style={{ width: "85%" }}></div>
                  </div>
                  <span className="country-count">8,542</span>
                </div>

                <div className="country-item">
                  <span className="country-name">United Kingdom</span>
                  <div className="country-bar">
                    <div className="bar-fill" style={{ width: "55%" }}></div>
                  </div>
                  <span className="country-count">4,231</span>
                </div>

                <div className="country-item">
                  <span className="country-name">Germany</span>
                  <div className="country-bar">
                    <div className="bar-fill" style={{ width: "40%" }}></div>
                  </div>
                  <span className="country-count">3,124</span>
                </div>

                <div className="country-item">
                  <span className="country-name">Canada</span>
                  <div className="country-bar">
                    <div className="bar-fill" style={{ width: "30%" }}></div>
                  </div>
                  <span className="country-count">2,456</span>
                </div>

                <div className="country-item">
                  <span className="country-name">France</span>
                  <div className="country-bar">
                    <div className="bar-fill" style={{ width: "22%" }}></div>
                  </div>
                  <span className="country-count">1,823</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>


      <DashboardTable
        titel="Top Performing Links"

        columns={[
          { label: " Link", accessor: "link" },
          { label: "Clicks", accessor: "clicks" },
          { label: "Unique", accessor: "unique" },
          { label: "CTR", accessor: "ctr" },

          {
            label: "Trend",
            render: (row) => (
              <span
                className={`trend ${row.trendType === "up" ? "up" : "down"}`}
              >
                {row.trendType === "up" ? "↑" : "↓"} {row.trend}
              </span>
            )
          }

        ]}
        links={topLinksData}

      />
      <section className="device-browser">
        <div className="card">
          <div className="card-header">
            <h3>Devices & Browsers</h3>
          </div>

          <div className="card-body">
            <div className="device-grid">

              {/* Devices */}
              <div className="device-section">
                <h4>Devices</h4>
                <div className="device-list">
                  <div className="device-item">
                    <span className="device-name">Mobile</span>
                    <span className="device-percent">62%</span>
                  </div>
                  <div className="device-item">
                    <span className="device-name">Desktop</span>
                    <span className="device-percent">34%</span>
                  </div>
                  <div className="device-item">
                    <span className="device-name">Tablet</span>
                    <span className="device-percent">4%</span>
                  </div>
                </div>
              </div>

              {/* Browsers */}
              <div className="device-section">
                <h4>Browsers</h4>
                <div className="device-list">
                  <div className="device-item">
                    <span className="device-name">Chrome</span>
                    <span className="device-percent">58%</span>
                  </div>
                  <div className="device-item">
                    <span className="device-name">Safari</span>
                    <span className="device-percent">24%</span>
                  </div>
                  <div className="device-item">
                    <span className="device-name">Firefox</span>
                    <span className="device-percent">12%</span>
                  </div>
                  <div className="device-item">
                    <span className="device-name">Edge</span>
                    <span className="device-percent">6%</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default DashboardAnalytics;