import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./containers/navbar";
import HomePage from "./pages/home";
import ServicePage from "./pages/Services";
import ProjectPage from "./pages/Projects";
import BlogPage from "./pages/Blog";
import ContactPage from "./pages/Contact";
import Footer from "./containers/footer";
import BookDetail from "./pages/BookDetail";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";

const NavBarItems = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Services",
    path: "/services",
  },
  {
    title: "Projects",
    path: "/projects",
  },
  {
    title: "Blog",
    path: "/blog",
  },
  {
    title: "Contact",
    path: "/contact",
  },
];

function App() {
  return (
    <BrowserRouter>
      <NavBar brand="wastix" items={NavBarItems} />
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/Services" element={<ServicePage />}></Route>
        <Route path="/Projects" element={<ProjectPage />}></Route>
        <Route path="/Blog" element={<BlogPage />}></Route>
        <Route path="/Contact" element={<ContactPage />}></Route>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route>
        <Route path="/Dashboard" element={<Dashboard />}></Route>
        <Route path="/book/:id" element={<BookDetail />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
