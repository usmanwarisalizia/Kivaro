import { Button, ButtonArrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Cta() {
  return (
    <section id="contact" className="relative overflow-hidden border-b-2 border-border py-24 md:py-36">
      {/* faint backdrop word */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[28vw] font-bold uppercase leading-none tracking-tighter text-muted/30"
      >
        MOVE
      </span>

      <div className="relative mx-auto max-w-[95vw]">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,11vw,12rem)] font-bold uppercase leading-[0.82] tracking-tighter">
            Let's make <br />
            something <span className="text-accent">move.</span>
          </h2>
        </Reveal>

        <form onSubmit={(e) => e.preventDefault()} className="mt-12 max-w-3xl">
          <label
            htmlFor="email"
            className="text-xs font-bold uppercase tracking-widest text-muted-foreground"
          >
            Drop your email — we'll be in touch within 24h
          </label>
          <div className="mt-3 flex flex-col gap-4 border-b-2 border-border focus-within:border-accent md:flex-row md:items-end md:gap-0">
            <input
              id="email"
              type="email"
              required
              placeholder="YOUR@EMAIL.COM"
              className="h-20 w-full flex-1 bg-transparent px-0 text-3xl font-bold uppercase tracking-tight text-foreground placeholder:text-muted focus:outline-none md:h-24 md:text-5xl"
            />
            <Button type="submit" size="lg" className="mb-1 shrink-0 md:mb-3">
              Send it <ButtonArrow />
            </Button>
          </div>
        </form>

        <div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
          {(
            [
              { k: "Email", v: "usmanwaris1999@gmail.com", href: "mailto:usmanwaris1999@gmail.com" },
              { k: "Phone", v: "0323 6724894", href: "tel:+923236724894" },
              { k: "Studio", v: "Remote · Worldwide", href: undefined },
            ] as const
          ).map(({ k, v, href }) => {
            const cell =
              "block bg-background p-6 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none";
            const content = (
              <>
                <span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {k}
                </span>
                <span className="mt-2 block break-words font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                  {v}
                </span>
              </>
            );
            return href ? (
              <a key={k} href={href} className={cell}>
                {content}
              </a>
            ) : (
              <div key={k} className={cell}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
