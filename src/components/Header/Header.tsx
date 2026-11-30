import { Link } from "react-router-dom";
import { CalendarIcon } from "lucide-react";
import AskAI from "../AskAI/AskAI";
import { Button } from "@/components/ui/button";
import { portfolioData } from "../../data/portfolio";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

const Header = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
      <nav className="mx-auto flex max-w-(--max-width) items-center gap-10 px-8 py-4 max-md:px-4 max-md:py-3">
        <Link
          to="/"
          // Link alone won't scroll when already on "/", so always return to the top.
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-sans text-[1.075rem] font-bold tracking-[-0.02em] whitespace-nowrap text-foreground no-underline hover:text-foreground"
        >
          harinder.dev
        </Link>
        <ul className="flex gap-7 text-[0.9375rem] max-md:hidden">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="text-muted-foreground no-underline transition-colors hover:text-foreground"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <AskAI />
          {portfolioData.booking.calLink && (
            <Button asChild size="sm">
              <a href="#book" className="no-underline hover:text-primary-foreground">
                <CalendarIcon />
                Book a call
              </a>
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
