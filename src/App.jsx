import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Movies from "./pages/Movies";
import Contact from "./pages/Contact";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <h1>
          <Home />
        </h1>
      ),
    },
    {
      path: "/about",
      element: (
        <h1>
          <About />
        </h1>
      ),
    },
    {
      path: "/movies",
      element: (
        <h1>
          <Movies />
        </h1>
      ),
    },
    {
      path: "/contact",
      element: (
        <h1>
          <Contact />
        </h1>
      ),
    },
  ]);
  return <RouterProvider router={router}/>;
};

export default App;
