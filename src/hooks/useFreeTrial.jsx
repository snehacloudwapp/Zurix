import { useNavigate } from "react-router-dom";

const useFreeTrial = () => {
    const navigate = useNavigate();

    const handleFreeTrial = () => {
        const user = localStorage.getItem("user");

        if (user) {
            navigate("/dashboard");
        } else {
            // no user → signup page
            navigate("/SignUp");
        }
    };

    return handleFreeTrial;
};

export default useFreeTrial;
