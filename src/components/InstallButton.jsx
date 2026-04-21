import React, { useEffect, useState } from "react";
import GetAppIcon from "@mui/icons-material/GetApp";

function InstallButton() {
  const [prompt, setPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!prompt) return;

    prompt.prompt();
    const { outcome } = await prompt.userChoice;

    if (outcome === "accepted") {
      console.log("App installed");
    }
    setPrompt(null);
  };

  if (!prompt) return null;
  return (
    <button
      onClick={handleInstall}
      className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[var(--background-color)] rounded-xl bg-black shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-[1px]"
    >
      <GetAppIcon />
      <span className="">Install App</span>
    </button>
  );
}

export default InstallButton;
