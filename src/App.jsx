import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import CallCalibration from "./pages/CallCalibration.jsx";
import LuxStudio from "./pages/LuxStudio.jsx";
import ComplianceGate from "./pages/ComplianceGate.jsx";
import ArgusAI from "./pages/ArgusAI.jsx";
import Tricentis from "./pages/Tricentis.jsx";
import Marta from "./pages/Marta.jsx";
import NotFound from "./pages/NotFound.jsx";
import { NotesIndex, Note } from "./pages/Notes.jsx";

// Preview builds (VITE_HASH=1) use hash routing so the site works when opened from any folder.
const makeRouter = import.meta.env.VITE_HASH ? createHashRouter : createBrowserRouter;
const router = makeRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/work/call-calibration", element: <CallCalibration /> },
        { path: "/work/lux-studio", element: <LuxStudio /> },
        { path: "/work/compliance-gate", element: <ComplianceGate /> },
        { path: "/work/argusai", element: <ArgusAI /> },
        { path: "/studies/tricentis", element: <Tricentis /> },
        { path: "/studies/marta", element: <Marta /> },
        { path: "/notes", element: <NotesIndex /> },
        { path: "/notes/:slug", element: <Note /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  import.meta.env.VITE_HASH ? {} : { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" }
);

export default function App() {
  return <RouterProvider router={router} />;
}
