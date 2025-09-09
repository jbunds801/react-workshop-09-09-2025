import { useNavigate } from "react-router-dom";

function Home({ isSignedIn, setSignedIn }) {
    const navigate = useNavigate();

    const handleSignOut = () => {
        setSignedIn(false);
        navigate("/signin"); 
    }

    return (
        <div>
            <p>
                {isSignedIn ? "Please sign in" : 'Welcome Home!'}
            </p>
            <button onClick={handleSignOut}>Sign Out</button>
        </div>
    )
}

export default Home;