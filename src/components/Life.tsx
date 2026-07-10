import { Reveal } from '../lib/motion'
import { lifePhotos } from '../data/life'
import type { LifePhoto } from '../data/life'
import { profile } from '../data/profile'

function PhotoCard({ photo }: { photo: LifePhoto }) {
  return (
    <figure className="group mb-3 break-inside-avoid overflow-hidden rounded-xl border border-line bg-bg transition-colors duration-300 hover:border-ink/15">
      <div className="overflow-hidden">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="w-full saturate-[.88] transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.02] group-hover:saturate-100"
        />
      </div>
      <figcaption className="p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">{photo.label}</p>
        <p className="mt-1.5 text-[13px] leading-[1.55] text-ink/70">{photo.caption}</p>
      </figcaption>
    </figure>
  )
}

/** Official Spotify iframe embed: preview for logged-out visitors, no API key needed. */
function SpotifyCard() {
  return (
    <div className="mb-3 break-inside-avoid overflow-hidden rounded-xl border border-line bg-bg transition-colors duration-300 hover:border-ink/15">
      <iframe
        title="Houstatlantavegas by Drake on Spotify"
        src="https://open.spotify.com/embed/track/3XLSlQLJf3Ut0zvMUxnF1h?theme=0"
        width="100%"
        height="152"
        frameBorder="0"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block"
      />
      <div className="p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">On repeat</p>
        <p className="mt-1.5 text-[13px] leading-[1.55] text-ink/70">
          Hear it for yourself. The rest of the rotation lives on{' '}
          <a
            href={profile.spotify}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:text-copper"
          >
            my Spotify ↗
          </a>
          .
        </p>
      </div>
    </div>
  )
}

function ConfigTile({ title, lines }: { title: string; lines: [string, string, string?][] }) {
  return (
    <div className="mb-3 break-inside-avoid rounded-xl border border-line bg-code p-5 font-mono text-[12px] leading-[2]">
      <p className="text-ink/50"># {title}</p>
      {lines.map(([key, value, comment]) => (
        <p key={key} className="whitespace-nowrap">
          <span className="text-ink/60">{key}</span>
          <span className="text-ink/40"> = </span>
          <span className="text-copper">"{value}"</span>
          {comment && <span className="text-ink/40"> # {comment}</span>}
        </p>
      ))}
    </div>
  )
}

export function Life() {
  return (
    <section id="life" className="scroll-mt-24 bg-bg2 py-32">
      <div className="container-max">
        <Reveal>
          <p className="eyebrow">Off the clock</p>
          <h2 className="mt-4 max-w-2xl text-[32px] leading-[1.1] tracking-[-0.02em] lg:text-[42px]">
            Not everything is measured in nanoseconds.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.6] text-ink/55">
            Proof I go outside: Drake on every silkscreen, a well-loved X5, hikes with the boys,
            and a lot of basketball. If the plan is hoops and then eats, I'm already there.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 columns-1 gap-3 sm:columns-2 lg:columns-3">
            <PhotoCard photo={lifePhotos[0]} />
            <ConfigTile
              title="music"
              lines={[
                ['favorite_artist', 'Drake'],
                ['goat_album', 'Take Care', 'the greatest of all time'],
                ['on_repeat', 'Houstatlantavegas'],
                ['favorite_line', 'Throw your ones up in the air', 'where ever I go'],
                ['pcb_rule', 'one album per board'],
              ]}
            />
            <SpotifyCard />
            <PhotoCard photo={lifePhotos[1]} />
            <ConfigTile
              title="hoops"
              lines={[
                ['goat', 'Kevin Durant', 'not a debate'],
                ['team', 'Dallas Mavericks'],
                ['luka_trade', 'still not over it'],
                ['weekend_plan', 'hoops, then eats', 'always down'],
              ]}
            />
            {lifePhotos.slice(2).map((photo) => (
              <PhotoCard key={photo.src} photo={photo} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
