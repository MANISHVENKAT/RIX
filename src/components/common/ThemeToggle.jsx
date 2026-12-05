import { Moon, Sun } from "lucide-react";

import { use Theme } from "@/lib/ThemeContext";

import { cn } from "@/lib/utils";

export default function Theme Toggle({ className = "" }) {

const { theme, toggle } = use Theme();

const is Dark = theme = = = "dark";

const Icon = is Dark ? Sun: Moon;

return (

<button

type="button"

onClick={toggle}

aria-label={isDark ? "Switch to day mode"

"Switch to night mode"}

title={isDark? "Day mode": "Night mode"}

className={cn(

"grid h-8 w-8 place-items-center rounded-full

border border-rix-line bg-white/[0.06] text-rix-silver

transition-colors hover:border-rix-silver/30

hover:text-rix-ink",

className

)}

>

<Icon className="h-3.5 w-3.5"

aria-hidden="true" />
  </button>
);
}
