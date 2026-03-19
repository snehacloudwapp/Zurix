import Button from "../../ui/button/Button";
import useFreeTrial from "../../../hooks/useFreeTrial";
import "../ctaSection/CtaSection.css"
const CtaSection = ({ title, label, buttons = [] }) => {
    const handleFreeTrial = useFreeTrial();

    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-content">
                    <h2>{title}</h2>
                    <p>{label}</p>

                    {buttons.length > 0 && (
                        <div className="cta-buttons">
                            {buttons.map((btn, index) => (
                                <Button
                                    key={index}
                                    label={btn.label}
                                    variant={btn.variant}
                                    onClick={btn.onClick || handleFreeTrial}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
