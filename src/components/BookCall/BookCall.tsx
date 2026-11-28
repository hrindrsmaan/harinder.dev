import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { portfolioData } from "../../data/portfolio";

const NAMESPACE = "book-call";

const BookCall = () => {
  const { calLink, title, description } = portfolioData.booking;

  useEffect(() => {
    if (!calLink) return;
    // Match the site: light theme, brand color from the --primary token.
    const brand = getComputedStyle(document.documentElement)
      .getPropertyValue("--primary")
      .trim();
    void getCalApi({ namespace: NAMESPACE }).then((cal) => {
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { "cal-brand": brand }, dark: {} },
      });
    });
  }, [calLink]);

  if (!calLink) return null;

  return (
    <section id="book" className="scroll-mt-20">
      <div className="mx-auto max-w-(--max-width) px-8 max-md:px-4">
        <div className="border-b pb-5">
          <h2 className="mb-2 text-[clamp(1.625rem,4vw,2.125rem)]">{title}</h2>
          <p className="mb-0 max-w-[640px] font-sans text-[1rem] text-muted-foreground">
            {description}
          </p>
        </div>

        <Cal
          namespace={NAMESPACE}
          calLink={calLink}
          config={{ layout: "month_view", theme: "light" }}
          className="mt-8 w-full overflow-auto"
        />
      </div>
    </section>
  );
};

export default BookCall;
