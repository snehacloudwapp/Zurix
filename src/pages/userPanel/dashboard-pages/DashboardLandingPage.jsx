import React, { useEffect } from 'react'
import { useOutletContext } from 'react-router-dom';
import "../dashboard-pages/DashboardLandingPage.css"
const DashboardLandingPage = () => {

  const { setHeaderData } = useOutletContext();
  useEffect(() => {
    setHeaderData({
      titel: "Landing Pages",
      btnlable: "Create Page",
      showButton: true,
      showDropdown: false,
    });
  }, []);

  const pagesData = [
    {
      id: 1,
      type: "product",
      title: "Summer Collection 2026",
      url: "zurix.io/p/summer-2026",
      views: "3,456",
      ctr: "12.4%",
      status: "Live"
    },
    {
      id: 2,
      type: "event",
      title: "Tech Summit 2026",
      url: "zurix.io/p/tech-summit",
      views: "2,187",
      ctr: "18.2%",
      status: "Live"
    },
    {
      id: 3,
      type: "bio",
      title: "My Link in Bio",
      url: "zurix.io/p/my-links",
      views: "0",
      ctr: "--",
      status: "Draft"
    }
  ];



  return (
    <>

      <section className="templates-section">
        <div className="card">
          <div className="card-header">
            <h3>Start from Template</h3>
          </div>
          <div className="card-body">
            <div className="templates-grid">
              <div className="template-card">
                <div className="template-preview">
                  <div className="template-placeholder product">
                    <span>Product Launch</span>
                  </div>
                </div>
                <div className="template-info">
                  <h4>Product Launch</h4>
                  <p>Perfect for new products</p>
                </div>
                <button className="btn btn-secondary btn-sm">Use
                  Template</button>
              </div>
              <div className="template-card">
                <div className="template-preview">
                  <div className="template-placeholder event">
                    <span>Event</span>
                  </div>
                </div>
                <div className="template-info">
                  <h4>Event Registration</h4>
                  <p>Webinars and conferences</p>
                </div>
                <button className="btn btn-secondary btn-sm">Use
                  Template</button>
              </div>
              <div className="template-card">
                <div className="template-preview">
                  <div className="template-placeholder promo">
                    <span>Promo</span>
                  </div>
                </div>
                <div className="template-info">
                  <h4>Promotion</h4>
                  <p>Sales and discounts</p>
                </div>
                <button className="btn btn-secondary btn-sm">Use
                  Template</button>
              </div>
              <div className="template-card">
                <div className="template-preview">
                  <div className="template-placeholder bio">
                    <span>Bio</span>
                  </div>
                </div>
                <div className="template-info">
                  <h4>Link in Bio</h4>
                  <p>Social media profiles</p>
                </div>
                <button className="btn btn-secondary btn-sm">Use
                  Template</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="pages-list">
        <div className="card">

          <div className="card-header">
            <div className="section-header full_section_header">
              <h2>Your Pages</h2>

              <div className="search-box">
                <svg width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>

                <input
                  type="text"
                  placeholder="Search pages..."
                />
              </div>
            </div>
          </div>

          <div className="card-body">
            <div className="pages-grid">

              {pagesData.map((page) => (
                <div className="page-card" key={page.id}>

                  <div className="page-thumbnail">
                    <div className={`page-preview ${page.type}`}>
                      <span>{page.type}</span>
                    </div>

                    <span className={`page-status ${page.status === "Live" ? "active" : "draft"
                      }`}>
                      {page.status}
                    </span>
                  </div>

                  <div className="page-content">
                    <h4>{page.title}</h4>
                    <p className="page-url">{page.url}</p>
                    <div className="page-stats">
                      <span><svg width="14" height="14"
                        viewBox="0 0 24 24" fill="none"
                        stroke="currentColor"
                        stroke-width="2"><path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle
                            cx="12" cy="12"
                            r="3"></circle></svg>{page.views} views</span>
                      <span><svg width="14" height="14"
                        viewBox="0 0 24 24" fill="none"
                        stroke="currentColor"
                        stroke-width="2"><path
                          d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline
                            points="15 3 21 3 21 9"></polyline><line
                              x1="10" y1="14" x2="21"
                              y2="3"></line></svg>{page.ctr} CTR</span>
                    </div>
                  </div>

                  <div class="page-actions">
                    <button class="icon-btn" title="Edit"><svg
                      width="16" height="16"
                      viewBox="0 0 24 24" fill="none"
                      stroke="currentColor"
                      stroke-width="2"><path
                        d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path
                          d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg></button>
                    <button class="icon-btn"
                      title="Analytics"><svg width="16"
                        height="16" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        stroke-width="2"><path
                          d="M18 20V10"></path><path
                            d="M12 20V4"></path><path
                              d="M6 20v-6"></path></svg></button>
                    <button class="icon-btn"
                      title="Duplicate"><svg width="16"
                        height="16" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        stroke-width="2"><rect x="9" y="9"
                          width="13" height="13"
                          rx="2"></rect><path
                            d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
                    <button class="icon-btn danger"
                      title="Delete"><svg width="16"
                        height="16" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor"
                        stroke-width="2"><polyline
                          points="3 6 5 6 21 6"></polyline><path
                            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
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

export default DashboardLandingPage