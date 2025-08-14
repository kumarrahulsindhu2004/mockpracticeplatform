import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./components/AppLayout/AppLayout.jsx"
import Home from "./components/UI/Pages/Home.jsx"
import Practice from "./components/UI/Pages/Practice.jsx"
import Login from "./components/UI/Pages/Login.jsx"
import Signup from "./components/UI/Pages/Signup.jsx"
import { AuthProvider } from "./components/contexts/AuthContext.jsx"

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/practice",
          element: <Practice />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/signup",
          element: <Signup />,
        },
      ],
    },
  ])

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
