import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const login = () => {
        navigate("/dashboard");
    };

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h2>Login</h2>
            <input placeholder="Username" /><br /><br />
            <input type="password" placeholder="Password" /><br /><br />
            <button onClick={login}>Login</button>
        </div>
    );
}