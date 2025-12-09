import React from "react";

const Header = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium">
          Hello <br /> <span className="text-3xl  font-semibold">Krish👋</span>
        </h1>
        <button className="rounded-sm text-lg font-medium bg-amber-700 px-5 py-2">LogOut</button>
      </div>
    </div>
  );
};

export default Header;
