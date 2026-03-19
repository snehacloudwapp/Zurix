import React, { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom';
import "../dashboard-domains/DashboardCustomDomains.css"
import DashboardTable from '../../../component/sections/recentLink/DashboardTable';
const DashboardCustomDomains = () => {

  const { setHeaderData } = useOutletContext();

  useEffect(() => {
    setHeaderData({
      titel: "Custom Domains",
      btnlable: "Add Domain",
      showButton: true,
      showDropdown: false,
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Domain submitted");
  };

  const linksData = [
    {
      domain: "links.com",
      links: 245,
      sslStatus: "Valid",
      status: "Active",
      added: "Oct 15, 2026"
    },
    {
      domain: "go.mybrand.io",
      links: 128,
      sslStatus: "Valid",
      status: "Active",
      added: "Sep 23, 2026"
    },
    {
      domain: "short.newproject.dev",
      links: 0,
      sslStatus: "Pending",
      status: "Verifying",
      added: "Nov 20, 2026"
    }
  ];

  return (
    <>
      <section className="add-domain-section">
        <div className="card">
          <div className="card-header">
            <h3>Add Custom Domain</h3>
          </div>

          <div className="card-body">
            <form className="create-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group" style={{ flex: 2 }}>
                  <label className="form-label">
                    Domain Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="links.yourbrand.com"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                >
                  Add Domain
                </button>
              </div>
            </form>

            <div className="setup-guide">
              <h4>Setup Instructions</h4>
              <ol className="setup-steps">
                <li>Add your domain above</li>
                <li>
                  Add a CNAME record pointing to{" "}
                  <code>custom.zurix.io</code>
                </li>
                <li>
                  Wait for DNS propagation (up to 48 hours)
                </li>
                <li>
                  SSL certificate will be automatically
                  generated
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>


      <DashboardTable
        titel="Recent Links"
        actionType="button"
        columns={[
          { label: "Domain", accessor: "domain" },
          { label: "Links", accessor: "links" },
          {
            label: "SSL Status",
            render: (row) => (
              <span className={`badge ${row.sslStatus === "Valid" ? "badge-success" : "badge-warning"}`}>
                {row.sslStatus}
              </span>
            )
          },
          {
            label: "Status",
            render: (row) => (
              <span className={`badge ${row.status === "Active" ? "badge-success" : "badge-warning"}`}>
                {row.status}
              </span>
            )
          },
          { label: "Added", accessor: "added" },
          {
            label: "Action", render: (row) => (
              <div className="action-buttons">
                <button className="icon-btn"
                  title="Settings"><svg
                    width="16" height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"><circle
                      cx="12" cy="12"
                      r="3"></circle><path
                        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09"></path></svg></button>
                <button className="icon-btn danger"
                  title="Remove"><svg
                    width="16" height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"><polyline
                      points="3 6 5 6 21 6"></polyline><path
                        d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
              </div>
            )
          }
        ]}
        links={linksData}
      />

      <section className="dns-help">
        <div className="card">
          <div className="card-header">
            <h3>DNS Configuration Help</h3>
          </div>

          <div className="card-body">
            <div className="dns-info-grid">

              <div className="dns-info-item">
                <h4>CNAME Record</h4>

                <div className="dns-record">
                  <div className="dns-row">
                    <span className="dns-label">Type:</span>
                    <span className="dns-value">CNAME</span>
                  </div>

                  <div className="dns-row">
                    <span className="dns-label">Name:</span>
                    <span className="dns-value">
                      links (or your subdomain)
                    </span>
                  </div>

                  <div className="dns-row">
                    <span className="dns-label">Value:</span>
                    <span className="dns-value">
                      custom.zurix.io
                    </span>
                  </div>
                </div>
              </div>

              <div className="dns-info-item">
                <h4>Common DNS Providers</h4>

                <ul className="dns-providers">
                  <li>Cloudflare</li>
                  <li>GoDaddy</li>
                  <li>Namecheap</li>
                  <li>Google Domains</li>
                  <li>AWS Route 53</li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>


    </>
  )
}

export default DashboardCustomDomains