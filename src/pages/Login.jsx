import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/dashboard", { replace: true, state: "this is dummy message" });
  }

  return (
    <div>
      {isAuth && <Navigate to="/dashboard" replace={true} />}
      <h1>Login</h1>
      <form
        on
        onSubmit={() => {
          handleSubmit;
        }}
      >
        <button>Login</button>
      </form>
      <button onClick={() => setIsAuth((is) => !is)}>Toggle Auth</button>
    </div>
  );
}

export default Login;
