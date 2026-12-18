import ControlledForm from "./components/ControlledForm";
import { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  return (
    <div className="card">
      <ControlledForm />
      <Toaster />
    </div>
  );
}

export default App;
