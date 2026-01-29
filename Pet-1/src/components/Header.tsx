import { useState } from "react";

function Header() {
  type ButtonID = "first" | "second" | "tree";

  const [active, setActive] = useState<ButtonID>("first");

  const activebtn =
    "bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 p-2 rounded-2xl text-xl scale-110 transition-all duration-300";
  const basebtn =
    "bg-transparent p-2 rounded-2xl text-xl transition-all duration-300";

  return (
    <div className="h-16 w-[600px] bg-gray-300/50 ml-[640px] mt-10 backdrop-blur-sm flex items-center justify-center shadow-lg m-100 flex gap-20 rounded-2xl">
      <button
        onClick={() => setActive("first")}
        className={`${basebtn} ${active === "first" ? activebtn : ""}`}
      >
        Текущие задачи
      </button>

      <button
        onClick={() => setActive("second")}
        className={`${basebtn} ${active === "second" ? activebtn : ""}`}
      >
        Выполненые
      </button>

      <button
        onClick={() => setActive("tree")}
        className={`${basebtn} ${active === "tree" ? activebtn : ""}`}
      >
        Корзина
      </button>
    </div>
  );
}

export default Header;
