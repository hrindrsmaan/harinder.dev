import { ArrowUpRightIcon, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { factsData, portfolioData } from "../../data/portfolio";

const Hero = () => {
  const { name, title, company, location, description, social, booking } =
    portfolioData;

  return (
    <section
      id="home"
      className="pt-40 pb-20 max-md:pt-28 max-md:pb-12"
    >
      <div className="mx-auto grid max-w-(--max-width) gap-16 px-8 max-md:gap-10 max-md:px-4 md:grid-cols-[minmax(0,1fr)_320px] md:items-end">
        <div>
          <h1 className="mb-5 text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-balance">
            {name}
          </h1>

          <p className="mb-6 text-[clamp(1.125rem,2.4vw,1.5rem)] leading-[1.3] font-medium tracking-[-0.01em]">
            {title} at {company}
            <span className="text-muted-foreground"> · {location}</span>
          </p>

          <p className="mb-9 max-w-[62ch] text-[clamp(1rem,1.6vw,1.125rem)] leading-[1.65] text-muted-foreground">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {booking.calLink && (
              <Button asChild size="lg" className="px-4">
                <a href="#book" className="no-underline hover:text-primary-foreground">
                  <CalendarIcon />
                  Book a 15-minute call
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className="px-4">
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                LinkedIn
                <ArrowUpRightIcon className="text-muted-foreground" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-4">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                GitHub
                <ArrowUpRightIcon className="text-muted-foreground" />
              </a>
            </Button>
          </div>
        </div>

        <dl className="mb-0 border-t border-foreground text-[0.9375rem]">
          {factsData.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[96px_1fr] gap-4 border-b py-3"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
