import React from "react";
import { LuPhone } from "react-icons/lu";
import { HiOutlineMail } from "react-icons/hi";
import { GrLocation } from "react-icons/gr";


const Footer: React.FC = () => {
  return (
    <div className="bg-secondary text-gray-300 font-light text-sm px-8 py-6 w-100% ">
      <div className="flex justify-between max-lg:flex-col">
        <div className="w-100 mt-5">
          <h1 className="font-bold mb-3">About</h1>
          <p className="font-light text-sm">
            Lorem ipsum dolor, sit amet consectetur adipisicing sit amet consectetur adipisicing elit. Sapiente
            illo esse fugiat expedita <br /><br /> asperiores tempora reprehenderit ipsum nam
           reiciendis blantiis animi, consectetur adipisicing  quas fugit soluta!
          </p>
        </div>
        <div className="mt-5">
          <h1 className="font-bold mb-3 ">Links</h1>
          <ul>
            <li className="mb-1">Services</li>
            <li className="mb-1">Projects</li>
            <li className="mb-1">Contact Us</li>
            <li className="mb-1">Our Blog</li>
            <li>Request Pickup</li>
          </ul>
        </div>
        <div className="w-70 mt-5">
          <h1 className="font-bold mb-3 ">Working Hours</h1>
          <p className="mb-2">Lorem ipsum dolor sit, amet consectetur adipisicing.</p>
          <p>Mon-Fri: 9:00AM - 6:00PM</p>
          <p>Sat-Sun: 8:00AM - 4:00PM</p>
        </div>
        <div className="mt-5">
          <h1 className="font-bold mb-3">Get In Touch</h1>
          <div className="flex flex-row gap-2 items-center">
            <GrLocation className="text-primary font-bold"/>
            <p>Location: Douala, Akwa</p>
          </div>
          <div className="flex flex-row gap-2 items-center">
            <HiOutlineMail className="text-primary font-bold"/>
            Email: neh16valerie@gmail.com
          </div>
          <div className="flex flex-row gap-2 items-center">
            <LuPhone className="text-primary font-bold"/>
            <p>Phone: (237) 652-173-171</p>
          </div>
        </div>
      </div><hr className="mt-3"/>
      <div className="flex flex-col justify-center items-center mt-5">
        <p className="mb-2 text-primary">www.DownloadNewThemes.com</p>
        <p>copyright©2025 by Neh Valerie. All Rights Reserved</p>
    </div>
    </div>
  );
};

export default Footer;
