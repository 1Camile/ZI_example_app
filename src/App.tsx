
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";

function App() {
  return (
    <main>
      <h1>Przykładowa aplikacja</h1>

      <div className="forms-container">
        <LoginForm />
        <RegisterForm />
      </div>
    </main>
  );
}

export default App;
