import { ArrowUpRightIcon } from "lucide-react";
import { projectsData } from "../../data/portfolio";

const Work = () => {
  return (
    <section id="work">
      <div className="mx-auto max-w-(--max-width) px-8 max-md:px-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-foreground pb-5">
          <h2 className="mb-0 text-[clamp(1.625rem,4vw,2.125rem)]">Selected work</h2>
          <p className="mb-0 text-[0.9375rem] text-muted-foreground max-md:hidden">
            Systems I led, in production
          </p>
        </div>

        <ol className="flex flex-col">
          {projectsData.map((project) => (
            <li
              key={project.title}
              className="grid gap-6 border-b py-8 last:border-b-0 max-md:gap-2 max-md:py-6 md:grid-cols-[200px_minmax(0,1fr)]"
            >
              <p className="mb-0 pt-1 text-[0.875rem] text-muted-foreground">
                {project.org}
              </p>

              <div className="grid gap-x-12 gap-y-3 lg:grid-cols-[minmax(0,1fr)_260px]">
                <div>
                  <h3 className="mb-2 text-[clamp(1.125rem,2vw,1.375rem)] font-semibold tracking-[-0.015em]">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 no-underline"
                      >
                        {project.title}
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className="size-[0.9em] text-muted-foreground transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-highlight"
                        />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="mb-3 max-w-[65ch] text-[1rem] leading-[1.65] text-muted-foreground max-md:text-[0.9375rem]">
                    {project.description}
                  </p>
                  <p className="mb-0 text-[0.9375rem] font-medium">{project.role}</p>
                </div>

                <ul
                  aria-label="Stack"
                  className="flex flex-wrap content-start gap-x-3 gap-y-1 text-[0.875rem] text-muted-foreground lg:pt-1.5"
                >
                  {project.stack.map((tech) => (
                    <li key={tech} className="after:ml-3 after:text-border after:content-['/'] last:after:content-none">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Work;
