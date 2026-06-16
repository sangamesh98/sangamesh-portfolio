import { useState } from "react";

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("blue");

  const changeTheme = (themeName) => {
    document.body.classList.remove(
      "theme-purple",
      "theme-green",
      "theme-red"
    );

    if (themeName !== "blue") {
      document.body.classList.add(`theme-${themeName}`);
    }

    setTheme(themeName);
  };

  return (
    <div className="fixed top-5 right-5 z-50 flex gap-2">
      <button
        onClick={() => changeTheme("blue")}
        className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white"
        title="Blue"
      />

      <button
        onClick={() => changeTheme("purple")}
        className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white"
        title="Purple"
      />

      <button
        onClick={() => changeTheme("green")}
        className="w-8 h-8 rounded-full bg-green-500 border-2 border-white"
        title="Green"
      />

      <button
        onClick={() => changeTheme("red")}
        className="w-8 h-8 rounded-full bg-red-500 border-2 border-white"
        title="Red"
      />
    </div>
  );
}