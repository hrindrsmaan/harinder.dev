import { skillsData } from "../../data/portfolio";

const Skills = () => {
  return (
    <section id="skills">
      <div className="mx-auto max-w-(--max-width) px-8 max-md:px-4">
        <div className="border-b border-foreground pb-5">
          <h2 className="mb-0 text-[clamp(1.625rem,4vw,2.125rem)]">Skills</h2>
        </div>

        <dl className="mb-0 grid md:grid-cols-2 md:gap-x-12">
          {skillsData.map(({ group, items }) => (
            <div
              key={group}
              className="grid grid-cols-[140px_minmax(0,1fr)] gap-4 border-b py-4 max-md:grid-cols-1 max-md:gap-1"
            >
              <dt className="text-[0.9375rem] font-medium">{group}</dt>
              <dd className="text-[0.9375rem] leading-[1.6] text-muted-foreground">
                {items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
