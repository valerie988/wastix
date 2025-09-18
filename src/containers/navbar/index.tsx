import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LuPhone } from "react-icons/lu";
import Button from "../../components/button/button";
import { FiMenu, FiX } from "react-icons/fi";

interface NavBarProps {
  brand: string;
  items: NavBarItems[];
}

interface NavBarItems {
  title: string;
  path: string;
}

const NavBar: React.FC<NavBarProps> = ({ brand, items }) => {
  const [isOpen, setisOpen] = useState(false);

  const toggleMenu = () => {
    setisOpen(!isOpen);
  };

  return (
    <div className="relative z-4">
      <div className="flex justify-between p-3 items-center fixed bg-white w-full">
        <h1 className="text-primary fond-black text-3xl">{brand}</h1>

        <div className="flex gap-10 items-center max-lg:hidden">
          <ul className="flex gap-8 text-xl max-xl:gap-4">
            {items.map((items) => (
              <li className="hover:text-primary" key={items.path}>
                <Link to={items.path}>{items.title}</Link>
              </li>
            ))}
          </ul>
          |
          <div className="flex gap-2 items-center">
            <LuPhone className="text-primary font-bold" />
            <p>(237)-652-173-171</p>
          </div>
          <Link to="/Login">
          <Button
            className="bg-primary px-9 py-3 text-white rounded-lg"
            title="Login"
          />
          </Link>
        </div>
      </div>
      <div>
        <div
          onClick={toggleMenu}
          className="hidden max-lg:block absolute top-8 right-12"
        >
          {isOpen ? <FiX fontSize={30} /> : <FiMenu fontSize={30} />}
        </div>
        {isOpen && (
          <div className="hidden max-lg:block flex flex-col gap-2 items-center bg-green-100 p-5 w-60 absolute right-0 left-{-34} hidden max-lg:block">
            <ul className="flex flex-col gap-2 text-xl">
              {items.map((items) => (
                <li className="hover:text-primary" key={items.path}>
                  <Link to={items.path}>{items.title}</Link>
                </li>
              ))}
            </ul>

            <div className="flex gap-2 items-center">
              <LuPhone className="text-primary font-bold" />
              <p>(237)-652-173-171</p>
            </div>
            <Link to="/Login">
              <Button
                className="bg-primary px-9 py-3 text-white rounded-lg"
                title="Login"
              />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
