import { FaHome } from "react-icons/fa";
import { MdOutlineHomeRepairService } from "react-icons/md";
import { MdOutlineContactPhone } from "react-icons/md";
import { FaBlog } from "react-icons/fa6";
import { TbDashboard } from "react-icons/tb";
import { GrProjects } from "react-icons/gr";
import { Link } from "react-router-dom";
import Button from "../button/button";

const SideBar = () => {
  return (
    <div className="py-6 px-5 bg-green-900 w-65 h-170 text-white rounded-xl m-2">
      <h1 className="font-bold text-4xl text-primary">wastix</h1>
      <div className="p-5">
        <div className="flex flex-row items-center pb-6 gap-3">
          <TbDashboard />
          <Link to="/Dashboard">Dashboard</Link>
        </div>
        <div className="flex flex-row items-center pb-6 gap-3">
          <FaHome />
          <Link to="/">Home</Link>
        </div>
        <div className="flex flex-row items-center pb-6 gap-3">
          <MdOutlineHomeRepairService />
          <Link to="/">Service</Link>
        </div>
        <div className="flex flex-row items-center pb-6 gap-3">
          <GrProjects />
          <Link to="/">Project</Link>
        </div>
        <div className="flex flex-row items-center pb-6 gap-3">
          <FaBlog />
          <Link to="/">Blog</Link>
        </div>
        <div className="flex flex-row items-center pb-6 gap-3">
          <MdOutlineContactPhone />
          <Link to="/">Contact</Link>
        </div>
      </div>
      <div className="py-10">
        <Link to="/Login">
          <Button
            className="bg-primary px-20 py-2 text-white rounded-lg"
            title="Login"
          />
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
