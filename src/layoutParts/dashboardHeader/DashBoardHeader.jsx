
import Button from "../../component/ui/button/Button";
import "../dashboardHeader/DashBoardHeader.css"

const DashboardHeader = ({ titel, btnlable, showButton, showDropdown, isOpen, setIsOpen }) => {
    return (
        <header className="header">
            <div className="header-content">
                <h1 className={`page-title ${!isOpen ? "active" : ""}`}>
                    {titel}
                </h1>

                <div className="header-actions">

                    {showDropdown && (
                        <select>
                            <option>Option 1</option>
                            <option>Option 2</option>
                        </select>
                    )}
                    {showButton && (<Button variant="btn btn-primary" label={btnlable} icon={<svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>} />
                    )}

                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
