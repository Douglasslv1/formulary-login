import React from "React"
import {useState} from "react"
import Style from "./Style.module.css"

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Senha:", senha);

  };

  return (
    <section className={Style.Formulary}>
      <div className={Style.Text}>
        <h1>Login</h1>
        <h2>Coding sprint</h2>
      </div>
      <form onSubmit={handleLogin} className={Style.Form}>
        <input type="email"
        placeholder="Digite seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required></input>

        <input type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required />

        <button type="submit">Entrar</button>


        
      </form>
    </section>
  )

};