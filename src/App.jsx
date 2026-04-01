import { BrowserRouter } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <ToastContainer position="top-right" autoClose={3000} />
        <AppRoutes />
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;