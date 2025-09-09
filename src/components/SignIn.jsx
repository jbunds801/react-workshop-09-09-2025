import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SignIn() {
    const [isSignedIn, setSignedIn] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        if (isSignedIn) {
            navigate("/");
        } else {
            navigate("/signin");
        }
    }, [isSignedIn, navigate]);


    function handleClick() {
        if (isSignedIn) {
            setSignedIn(false);
        } else {
            setSignedIn(true);
            navigate("/"); // Use useEffect to navigate to home when isSigned changes
        };
    };


    return (
        <>
            <p> {isSignedIn ? "Welcome Home!" : "Sign in to go Home"}</p>
            {!isSignedIn && <button onClick={handleClick}>{/* {isSignedIn ? "Log Out" : "Sign In"} */} Sign In </button>}
        </>
    );
};

export default SignIn;