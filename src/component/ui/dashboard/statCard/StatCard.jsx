
import "../statCard/StatCard.css"
const StatCard = ({ iconBg, iconColor, icon, value, label, change }) => {
    return (
        <div className="stat-card">
            <div
                className="stat-icon"
                style={{ background: iconBg, color: iconColor }}
            >
                {icon}
            </div>

            <div className="stat-content">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
                <div className="stat-change positive">{change}</div>
            </div>
        </div>
    );
};

export default StatCard;
