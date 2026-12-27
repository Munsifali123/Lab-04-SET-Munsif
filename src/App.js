import { useContext } from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import { UserProvider } from "./context/UserContext";
import { ThemeContext, ThemeProvider } from "./context/ThemeContext";
import UserProfile from "./components/UserProfile";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

const Layout = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <ThemeToggle />
      <UserProfile />
      <Counter />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <Provider store={store}>
      <UserProvider>
        <Layout />
      </UserProvider>
    </Provider>
  </ThemeProvider>
);

export default App;
