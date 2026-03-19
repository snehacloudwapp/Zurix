import React from "react";
import "../recentLink/DashboardTable.css"
import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../../ui/button/Button";
import InputField from "../../form/input/Input";
const DashboardTable = ({ titel, actionType, columns, links = [] }) => {
    const navigate = useNavigate();


    return (
        <>
            <section className="domains-list">
                <div className="card">
                    <div className="card-header">
                        <div className="section-header">
                            <h2>{titel}</h2>
                            {actionType === "button" && (
                                <Button variant="btn btn-secondary btn-sm" label="View All" onClick={() => navigate("/dashboard/dashboardurlshortner")} />
                            )}

                            {actionType === "search" && (
                                <InputField type="text" placeholder="Search links..." variant="search-input" />)}

                            {actionType === "none" && null}
                        </div>
                    </div>

                    <div className="card-body" style={{ padding: 0 }}>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        {columns && columns.map((col, index) => (
                                            <th key={index}>{col.label}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {links && links.map((link, rowIndex) => (
                                        <tr key={rowIndex}>
                                            {columns && columns.map((col, colIndex) => (
                                                <td key={colIndex}>
                                                    {col.render
                                                        ? col.render(link)
                                                        : link[col.accessor]}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default DashboardTable;
