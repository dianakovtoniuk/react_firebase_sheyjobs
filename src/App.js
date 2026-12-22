import { useSelector } from "react-redux";
import Loader from "./components/Loader";
import "./stylesheets/custom-components.css";
import "./stylesheets/layout.css";

function App() {
  const { loading } = useSelector((state) => state.alert);
  return <div>{loading && <Loader />}</div>;
}

export default App;
