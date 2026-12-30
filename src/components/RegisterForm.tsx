
function RegisterForm() {
  return (
    <section>
      <h2>Rejestracja</h2>

      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <input
          type="text"
          placeholder="Imię"
          required
        />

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

        <button type="submit">Zarejestruj się</button>
      </form>
    </section>
  );
}

export default RegisterForm;
