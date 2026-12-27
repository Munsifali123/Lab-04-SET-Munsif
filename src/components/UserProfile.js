import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Button from "./Button";

const UserProfile = () => {
  const { user, loggedIn, setLoggedIn, error } = useContext(UserContext);

  return (
    <div>
      <h1>Welcome, {user}!</h1>
      {loggedIn && error && <p>{error}</p>}
      <Button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Logout" : "Login"}
      </Button>
    </div>
  );
};

export default UserProfile;
