import React, { useEffect } from 'react'
import DashboardHeader from '../../../layoutParts/dashboardHeader/DashBoardHeader'
import { useOutletContext } from "react-router-dom";
import StatCard from '../../../component/ui/dashboard/statCard/StatCard';
import QuickShorten from '../../../component/sections/quickshortenSection/QuickShorten';

import DashboardTable from '../../../component/sections/recentLink/DashboardTable';

const DashBoard = () => {
    const { setHeaderData } = useOutletContext();

    useEffect(() => {
        setHeaderData({
            titel: "Dashboard",
            btnlable: "Create Link",
            showButton: true,
            showDropdown: false,
        });
    }, []);

    const statsData = [
        {
            id: 1,
            iconBg: "rgba(255, 91, 60, 0.1)",
            iconColor: "#ff5b3c",
            value: "1,234",
            label: "Total Links",
            change: "+12% from last month",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
            ),
        },
        {
            id: 2,
            iconBg: "rgba(16, 185, 129, 0.1)",
            iconColor: "#10b981",
            value: "45.2K",
            label: "Total Clicks",
            change: "+8.5% from last month",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
            ),
        },
        {
            id: 3,
            iconBg: "rgba(59, 130, 246, 0.1)",
            iconColor: "#3b82f6",
            value: "56",
            label: "QR Codes",
            change: "+24% from last month",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                    <path d="M14 14h7v7h-7z"></path>
                </svg>
            ),
        },
        {
            id: 4,
            iconBg: "rgba(168, 85, 247, 0.1)",
            iconColor: "#a855f7",
            value: "12",
            label: "Landing Pages",
            change: "+3 new this month",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                    <path d="M3 9h18"></path>
                    <path d="M9 21V9"></path>
                </svg>
            ),
        },
    ];
    // table data
    const linksData = [
        {
            shortUrl: "zurix.io/summer26",
            destination: "https://example.com/summer-sale-2026-collection",
            clicks: "2,456",
            createdAt: "2 hours ago"
        },
        {
            shortUrl: "zurix.io/promo",
            destination: "https://example.com/promotional-offer-december",
            clicks: "1,823",
            createdAt: "5 hours ago"
        },
        {
            shortUrl: "zurix.io/docs",
            destination: "https://docs.example.com/getting-started-guide",
            clicks: "956",
            createdAt: "1 day ago"
        },
        {
            shortUrl: "zurix.io/webinar",
            destination: "https://example.com/webinar-registration-december",
            clicks: "743",
            createdAt: "2 days ago"
        },
        {
            shortUrl: "zurix.io/newsletter",
            destination: "https://example.com/newsletter-signup-form",
            clicks: "521",
            createdAt: "3 days ago"
        }
    ];
    return (
        <>
            {/* stat card */}
            <section className="stats-section">
                <div className="stats-grid">
                    {statsData.map((item) => (
                        <StatCard
                            key={item.id}
                            iconBg={item.iconBg}
                            iconColor={item.iconColor}
                            value={item.value}
                            label={item.label}
                            change={item.change}
                            icon={item.icon}
                        />
                    ))}
                </div>
            </section>
            <QuickShorten titel="Quick Shorten" />
            <DashboardTable
                titel="Recent Links"
                actionType="button"
                columns={[
                    { label: "Short Link", accessor: "shortUrl" },
                    { label: "Destination", accessor: "destination" },
                    { label: "Clicks", accessor: "clicks" },
                    { label: "Created", accessor: "createdAt" },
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

export default DashBoard;

