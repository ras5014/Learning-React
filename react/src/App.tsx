import ControlledForm from "./components/ControlledForm";
import { Toaster } from "react-hot-toast";
import "./App.css";
import UnControlledForm from "./components/UnControlledForm";

function App() {
  return (
    <div className="card">
      <ControlledForm />
      <UnControlledForm />
      <Toaster />
    </div>
  );
}

export default App;
