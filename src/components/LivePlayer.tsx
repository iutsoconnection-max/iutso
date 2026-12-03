import { InstagramIcon, TikTokIcon } from "./SocialIcons";
import { SOCIALS, type SocialName } from "@/lib/social";
import { click } from "@/lib/sound";

const ICONS: Record<SocialName, (props: { className?: string }) => React.ReactElement> = {
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
};

// Live alert bar: tells visitors the stream is on air, with icons that open
// the real social accounts.
export function LivePlayer() {
  return (
    <div className="fixed inset-x-2 bottom-2 z-50 sm:inset-x-4 sm:bottom-4" role="status">
      <div className="glass mx-auto flex max-w-3xl items-center gap-3 rounded-full py-2 pl-2 pr-2 shadow-glow sm:gap-4 sm:pl-3">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-destructive/20">
          <span className="absolute h-full w-full animate-ping rounded-full bg-destructive/30" />
          <span className="h-3 w-3 rounded-full bg-destructive" />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-destructive">En vivo ahora</p>
          <p className="truncate font-display text-sm font-semibold">
            ¡Estamos en vivo! <span className="text-muted-foreground">Míranos en nuestras redes</span>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {SOCIALS.map(({ name, url }) => {
            const Icon = ICONS[name];
            return (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={click}
                title={name}
                aria-label={`Ver ${name} de IU Connection`}
                className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-foreground transition hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
