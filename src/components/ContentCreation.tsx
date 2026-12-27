import { useMemo, useState } from 'react';
import { ExternalLink, ListVideo, Play, Star } from 'lucide-react';
import { Youtube } from './ui/BrandIcons';
import { useLang } from '../i18n';
import {
  channel,
  contentTopics,
  creationSkills,
  creationTools,
  playlists,
  videoCategories,
  videos,
  youtubeEmbedPlaylist,
  youtubePlaylist,
  youtubeThumb,
  youtubeWatch,
  type VideoCategory,
} from '../data/videos';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { ButtonLink } from './ui/Button';

const INITIAL_COUNT = 6;

/** Click-to-load YouTube player: no third-party request until the visitor asks for it. */
function PlaylistPlayer({ id, title }: { id: string; title: string }) {
  const { t } = useLang();
  const [loaded, setLoaded] = useState(false);
  const firstVideo = videos.find((v) => v.category === 'ensp') ?? videos[0];

  if (loaded) {
    return (
      <iframe
        src={`${youtubeEmbedPlaylist(id)}&autoplay=1`}
        title={title}
        className="aspect-video w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="group relative block aspect-video w-full overflow-hidden"
      aria-label={`${t.content.loadPlayer} — ${title}`}
    >
      <img src={youtubeThumb(firstVideo.id)} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
      <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
      <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110">
        <Play size={26} fill="currentColor" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4 text-left text-xs text-white/80">{t.content.playerNotice}</span>
    </button>
  );
}

export function ContentCreation() {
  const { t, l } = useLang();
  const c = t.content;
  const [category, setCategory] = useState<VideoCategory | 'all'>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const list = category === 'all' ? videos : videos.filter((v) => v.category === category);
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [category]);
  const shown = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const catLabel = (id: VideoCategory) => l(videoCategories.find((vc) => vc.id === id)!.label);

  return (
    <Section id="content" eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      {/* Channel presentation */}
      <Reveal>
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-red-500/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/25">
                  <Youtube size={24} />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-fg">{channel.name}</p>
                  <p className="font-mono text-xs text-muted">youtube.com</p>
                </div>
              </div>
              <h3 className="eyebrow mt-6 mb-3">{c.topicsTitle}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {contentTopics.map((tp) => (
                  <li key={tp.en} className="chip">
                    {l(tp)}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={channel.url} external icon={<Youtube size={16} />}>
                  {c.visitChannel}
                </ButtonLink>
                <ButtonLink href={channel.subscribeUrl} external variant="secondary">
                  {c.subscribe}
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3">{c.skillsTitle}</h3>
                <ul className="space-y-1.5">
                  {creationSkills.map((s) => (
                    <li key={s.en} className="flex gap-2 text-sm text-muted">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                      {l(s)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-3">{c.toolsTitle}</h3>
                <ul className="flex flex-wrap gap-2">
                  {creationTools.map((tool) => (
                    <li key={tool} className="rounded-lg border border-line bg-surface-2/60 px-3 py-1.5 font-mono text-xs font-semibold text-fg">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Playlists */}
      <Reveal className="mt-12">
        <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-semibold text-fg">
          <ListVideo size={20} className="text-accent-2" /> {c.playlistsTitle}
        </h3>
        {playlists.map((pl) => (
          <div key={pl.id} className="card grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <PlaylistPlayer id={pl.id} title={pl.title} />
            <div className="flex flex-col p-6">
              <span className="chip w-fit">Huawei eNSP</span>
              <p className="mt-3 font-display text-lg leading-snug font-semibold text-fg" lang="fr">
                {pl.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{l(pl.description)}</p>
              <div className="mt-auto pt-5">
                <ButtonLink href={youtubePlaylist(pl.id)} external variant="secondary" icon={<ExternalLink size={15} />}>
                  {c.openPlaylist}
                </ButtonLink>
              </div>
            </div>
          </div>
        ))}
      </Reveal>

      {/* Video gallery */}
      <div className="mt-12">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h3 className="font-display text-xl font-semibold text-fg">{c.videosTitle}</h3>
          <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
            {[{ id: 'all' as const, label: c.allCategories }, ...videoCategories.map((vc) => ({ id: vc.id, label: l(vc.label) }))].map(
              (vc) => (
                <button
                  key={vc.id}
                  type="button"
                  aria-pressed={category === vc.id}
                  onClick={() => {
                    setCategory(vc.id);
                    setExpanded(false);
                  }}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition',
                    category === vc.id
                      ? 'border-accent-2/60 bg-accent-2/15 text-accent-2'
                      : 'border-line text-muted hover:border-line-strong hover:text-fg',
                  )}
                >
                  {vc.label}
                </button>
              ),
            )}
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((v) => (
            <li key={v.id}>
              <article className="card card-hover group flex h-full flex-col overflow-hidden">
                <a
                  href={youtubeWatch(v.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-video overflow-hidden bg-surface-2"
                  tabIndex={-1}
                  aria-hidden
                >
                  <img
                    src={youtubeThumb(v.id)}
                    alt=""
                    loading="lazy"
                    width={480}
                    height={360}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-night/0 transition group-hover:bg-night/35">
                    <span className="grid h-12 w-12 scale-90 place-items-center rounded-full bg-red-600 text-white opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                      <Play size={20} fill="currentColor" />
                    </span>
                  </span>
                  {v.featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-night/80 px-2 py-1 text-[11px] font-semibold text-cyan backdrop-blur">
                      <Star size={11} fill="currentColor" /> {c.featured}
                    </span>
                  )}
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-[10px]">{catLabel(v.category)}</span>
                    <span className="font-mono text-[10px] text-faint">{c.inFrench}</span>
                  </div>
                  <h4 className="mt-2 line-clamp-2 font-semibold leading-snug text-fg" lang="fr">
                    {v.title}
                  </h4>
                  <a
                    href={youtubeWatch(v.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-2 hover:underline"
                  >
                    <Youtube size={15} /> {c.watch}
                    <span className="sr-only">
                      : {v.title} {t.common.newTab}
                    </span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {filtered.length > INITIAL_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              className="rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent-2/60 hover:text-accent-2"
            >
              {expanded ? c.showLess : `${c.showAll} (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
