"use client";

import { useEffect } from "react";

// Greeting for visitors who open the devtools console.
const CONSOLE_ART = String.raw`
     ____                  ___  ____
    / ___|  __ _ _ __ ___ / _ \/ ___|
    \___ \ / _' | '_ ' _ \ | | \___ \
     ___) | (_| | | | | | | |_| |___) |
    |____/ \__,_|_| |_| |_|\___/|____/

   Curious how this works? Type "help" in the Terminal app.
`;

const CONSOLE_ART_STYLE = "font-family: monospace; font-size: 12px; line-height: 1.2; color: #0a84ff;";

let hasLoggedConsoleArt = false;

const ConsoleArt = () => {
  useEffect(() => {
    if (hasLoggedConsoleArt) return;
    hasLoggedConsoleArt = true;
    console.log(`%c${CONSOLE_ART}`, CONSOLE_ART_STYLE);
  }, []);

  return null;
};

export default ConsoleArt;
