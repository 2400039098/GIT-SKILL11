import { createRoot } from "react-dom/client";
import "./index.css";
import UserList from "./components/UserList.jsx";

createRoot(document.getElementById("root")).render(
  <UserList />
);