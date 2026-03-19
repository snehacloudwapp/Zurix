import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom';
import "../dashboard-qr/DashboardQr.css"
import InputField from '../../../component/form/input/Input';
import Button from '../../../component/ui/button/Button';
const DashboardQr = () => {
  const { setHeaderData } = useOutletContext();
  
  const [contentType, setContentType] = useState("URL");
  const [content, setContent] = useState("");
  const [qrName, setQrName] = useState("");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");

  const qrItems = [
    { title: "Website Homepage", url: "zurix.io", scans: "1,234" },
    { title: "Product Catalog", url: "shop.zurix.io/catalog", scans: "856" },
    { title: "Contact vCard", url: "contact@zurix.io", scans: "542" },
    { title: "Event Registration", url: "zurix.io/event-2026", scans: "328" },
  ];
  useEffect(() => {
    setHeaderData({
      titel: "QR Code Generator",
      btnlable: "Create QR Code",
      showButton: true,
      showDropdown: false,
    });
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ contentType, content, qrName, fgColor, bgColor });
  };
  return (
    <>
      <section className="qr-generator">
        <div className="qr-grid">
          <div className="card">
            <div className="card-header">
              <h3>Generate QR Code</h3>
            </div>
            <div className="card-body">
              <form className="create-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Content Type</label>
                  <select
                    className="form-input"
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                  >
                    <option>URL</option>
                    <option>Text</option>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>SMS</option>
                    <option>WiFi</option>
                    <option>vCard</option>
                  </select>
                </div>
                <InputField label="URL or Content" type="text" variant="form-input" placeholder="https://example.com" value={content} onChange={(e) => setContent(e.target.value)} />
                <InputField label="QR Code Name" type="text" variant="form-input" placeholder="My QR Code" onChange={(e) => setQrName(e.target.value)} />
                <div className="form-row">
                  <InputField label="Foreground Color" type="color" variant="form-input color-input" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
                  <InputField label="Background Color" value={bgColor} type="color" variant="form-input color-input" onChange={(e) => setBgColor(e.target.value)} />
                </div>
                <Button type="submit" label="Generate QR Code" variant="btn btn-primary btn-block" />

              </form>
            </div>
          </div>

          {/* QR Preview */}
          <div className="card qr-preview-card">
            <div className="card-header">
              <h3>Preview</h3>
            </div>
            <div className="card-body">
              <div className="qr-preview">
                <div className="qr-placeholder">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ccc"
                    strokeWidth="1"
                  >
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <rect x="14" y="14" width="3" height="3" />
                    <rect x="18" y="14" width="3" height="3" />
                    <rect x="14" y="18" width="3" height="3" />
                    <rect x="18" y="18" width="3" height="3" />
                  </svg>
                  <p>Your QR code will appear here</p>
                </div>
              </div>

              <div className="qr-actions">
                <button className="btn btn-secondary" disabled>
                  Download PNG
                </button>
                <button className="btn btn-secondary" disabled>
                  Download SVG
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QR Library Section */}
      <section className="qr-library">
        <div className="card">
          <div className="card-header">
            <div className="section-header full_section_header">
              <h2>QR Code Library</h2>
              <div className="search-box">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>

                <input type="text" placeholder="Search QR codes..." />
              </div>
            </div>
          </div>

          <div className="card-body">
            <div className="qr-library-grid">

              {/* QR Item */}
              {qrItems && qrItems.map((item) => (
                <div className="qr-library-item">
                  <div className="qr-thumbnail">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#333"
                      strokeWidth="1"
                    >
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                      <rect x="14" y="14" width="3" height="3" />
                      <rect x="18" y="14" width="3" height="3" />
                    </svg>
                  </div>

                  <div className="qr-item-info">
                    <h4>{item.title}</h4>
                    <p>{item.url}</p>
                    <span className="qr-scans">{item.scans}scans</span>
                  </div>

                  <div className="qr-item-actions">
                    <button className="icon-btn" title="Download">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </button>

                    <button className="icon-btn" title="Edit">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>

                    <button className="icon-btn danger" title="Delete">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>

              ))}

            </div>
          </div>
        </div>

      </section>

    </>
  )
}

export default DashboardQr