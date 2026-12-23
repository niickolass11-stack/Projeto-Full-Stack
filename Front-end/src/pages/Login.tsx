import { useState } from "react";
import Input from "../components/Input";
import { Link } from "react-router";
import Button from "../components/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(email, password);
  }

  return (
    <form
      className="flex h-screen items-center justify-center bg-[#161410]"
      onSubmit={onSubmit}
    >
      <div className="flex flex-col justify-center gap-2.5">
        <Link to="/">
          <img src="/public/logo.png " alt="" className="m-auto mb-4" />
        </Link>
        <Input
          placeholder="E-mail"
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Senha"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          title="Login"
          variant="default"
          onClick={() => {
            alert("Login efetuado");
          }}
        />

        <Link to="/register">
          <Button title="Não tenho conta" variant="outline" />
        </Link>
      </div>
    </form>
  );
};

export default Login;
