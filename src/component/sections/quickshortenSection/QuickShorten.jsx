import React from "react";
import "./QuickShorten.css"
import InputField from "../../form/input/Input";
import Button from "../../ui/button/Button";

const QuickShorten = ({ titel }) => {
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form Submitted");
    };
    return (
        <>
            {/* Quick Create Section */}
            <div class="shorten-section"></div>
            <section className="shorten-section">
                <div className="card">
                    <div className="card-header">
                        <h3>{titel}</h3>
                    </div>

                    <div className="card-body">
                        <form className="create-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <InputField label="Destination URL" type="url" variant="form-input" placeholder="https://example.com/your-long-url" flex="2" />
                                <InputField label="Custom Alias (Optional)" type="text" variant="form-input" placeholder="my-link" flex="1" />
                                <Button type="submit" label="Shorten" variant="btn btn-primary btn-lg" />
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default QuickShorten;
