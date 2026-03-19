import React, { useEffect } from 'react'
// import "../dashboard-url/DashboardUrlShortner.css"
import QuickShorten from '../../../component/sections/quickshortenSection/QuickShorten'

import { useOutletContext } from 'react-router-dom';
import DashboardTable from '../../../component/sections/recentLink/DashboardTable';

const DashboardUrlShortner = () => {
    const { setHeaderData } = useOutletContext();

    useEffect(() => {
        setHeaderData({
            titel: "URL Shortener",
            btnlable: "Create Link",
            showButton: true,
            showDropdown: false,
        });
    }, []);

    const linksData = [
        {
            shortUrl: "zurix.io/summer26",
            destination: "https://example.com/summer-sale-2026-collection",
            clicks: "2,456",
            createdAt: "2 hours ago",
            status: "Active"
        },
        {
            shortUrl: "zurix.io/promo",
            destination: "https://example.com/promotional-offer-december",
            clicks: "1,823",
            createdAt: "5 hours ago",
            status: "Expiring"
        },
        {
            shortUrl: "zurix.io/docs",
            destination: "https://docs.example.com/getting-started-guide",
            clicks: "956",
            createdAt: "1 day ago",
            status: "Active"
        },
        {
            shortUrl: "zurix.io/webinar",
            destination: "https://example.com/webinar-registration-december",
            clicks: "743",
            createdAt: "2 days ago",
            status: "Expiring"
        },
        {
            shortUrl: "zurix.io/newsletter",
            destination: "https://example.com/newsletter-signup-form",
            clicks: "521",
            createdAt: "3 days ago",
            status: "Active"
        }
    ];

    return (
        <>

            <QuickShorten titel="Shorten a URL" />
            <DashboardTable
                titel="Recent Links"
                actionType="button"
                columns={[
                    { label: "Short Link", accessor: "shortUrl" },
                    { label: "Destination", accessor: "destination" },
                    { label: "Clicks", accessor: "clicks" },
                    { label: "Created", accessor: "createdAt" },
                    {
                        label: "Status",
                        render: (row) => (
                            <span className={`badge ${row.status === "Active" ? "badge-success" : "badge-warning"}`}>
                                {row.status}
                            </span>
                        )   
                    },
                    {
                        label: "Action", render: (row) => (
                            <div>
                                <button className="icon-btn" title="Analytics" >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <path d="M18 20V10"></path>
                                        <path d="M12 20V4"></path>
                                        <path d="M6 20  v-6"></path>
                                    </svg>
                                </button>

                                <button className="icon-btn" title="Edit">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <path
                                            d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7">
                                        </path>
                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z">
                                        </path>
                                    </svg>
                                </button>

                                <button className="icon-btn danger" title="Delete" >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="3 6 5 6 21 6"></polyline>
                                        <path
                                            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2">
                                        </path>
                                    </svg>
                                </button>
                            </div>
                        )
                    }
                ]}
                links={linksData}
            />
        </>
    )
}

export default DashboardUrlShortner 