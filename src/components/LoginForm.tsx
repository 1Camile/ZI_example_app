
function LoginForm() {
  return (
    <section>
      <h2>Logowanie</h2>

      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <input
          type="email"
          placeholder="Adres e-mail"
          required
        />

        <input
          type="password"
          placeholder="Hasło"
          required
        />

        <button type="submit">Zaloguj do konta</button>
      </form>
    </section>
  );
}

export default LoginForm;
