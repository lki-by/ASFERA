import BackButton from "./BackButton.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import { COMPETITIONS, GENDERS, LEVELS } from "./competitionData.js";
import levelTk from "./assets/images/competition-level-tk.png";
import levelSd from "./assets/images/competition-level-sd.png";
import levelSmp from "./assets/images/competition-level-smp.png";
import levelSma from "./assets/images/competition-level-sma.png";
import competitionCardFrame from "./assets/images/competition-card-blank.png";
import putriFashionShow from "./assets/images/competition-putri-fashion-show.png";
import putriBadminton from "./assets/images/competition-putri-badminton.png";
import putriBasket from "./assets/images/competition-putri-basket.png";
import putriSprint from "./assets/images/competition-putri-lari-sprint.png";
import putriLkbb from "./assets/images/competition-putri-lkbb-lkbt.png";
import putriOlympiad from "./assets/images/competition-putri-olympiad-essay-kaligrafi.png";
import putriMhq from "./assets/images/competition-putri-mhq.png";
import putriSemaphore from "./assets/images/competition-putri-semaphore.png";
import putriSciencePlanner from "./assets/images/competition-putri-science-planner.png";
import putriSoloVocal from "./assets/images/competition-putri-solo-vocal.png";
import putriRatoehJaroe from "./assets/images/competition-putri-ratoeh-jaroe.png";
import putriSpeech from "./assets/images/competition-putri-speech-spelling-lcc.png";
import putriSenam from "./assets/images/competition-putri-senam.png";
import putriArt from "./assets/images/competition-putri-art.png";
import putriNewsAnchor from "./assets/images/competition-putri-news-anchor.png";
import putriPencakSilat from "./assets/images/competition-putri-pencak-silat.png";
import putriTapakSuci from "./assets/images/competition-putri-tapak-suci.png";
import putriMtq from "./assets/images/competition-putri-mtq-llai-quranic-science.png";
import putriStorytelling from "./assets/images/competition-putri-storytelling-poetry.png";
import putriKhotbah from "./assets/images/competition-putri-khotbah-siroh-dai.png";
import putriDayInMyLife from "./assets/images/competition-putri-a-day-in-my-life.png";
import "./CompetitionPage.css";

const LEVEL_FRAMES = {
  tk: levelTk,
  sd: levelSd,
  smp: levelSmp,
  sma: levelSma,
};

const PUTRI_ILLUSTRATIONS = [
  { keywords: ["senam semaphore"], src: putriSemaphore },
  { keywords: ["fashion show"], src: putriFashionShow },
  { keywords: ["badminton"], src: putriBadminton },
  { keywords: ["basket"], src: putriBasket },
  { keywords: ["lari sprint"], src: putriSprint },
  { keywords: ["lkbbt", "paskibra"], src: putriLkbb },
  { keywords: ["olimpiade", "essay", "kaligrafi", "math arena"], src: putriOlympiad },
  { keywords: ["mhq"], src: putriMhq },
  { keywords: ["science planner", "sains planner"], src: putriSciencePlanner },
  { keywords: ["solo vokal", "solo vocal", "vocal grup", "nasyid"], src: putriSoloVocal },
  { keywords: ["ratoeh jaroe"], src: putriRatoehJaroe },
  { keywords: ["speech", "spelling bee", "lcc"], src: putriSpeech },
  { keywords: ["senam"], src: putriSenam },
  { keywords: ["poster digital", "mewarnai", "menggambar"], src: putriArt },
  { keywords: ["news anchor", "pembawa berita"], src: putriNewsAnchor },
  { keywords: ["pencak silat"], src: putriPencakSilat },
  { keywords: ["tapak suci"], src: putriTapakSuci },
  { keywords: ["mtq", "llai", "quranic science"], src: putriMtq },
  { keywords: ["story telling", "storytelling", "puisi", "berkisah"], src: putriStorytelling },
  { keywords: ["khitobah", "khotbah", "siroh", "da'i", "dai"], src: putriKhotbah },
  { keywords: ["a day in my life", "vlog"], src: putriDayInMyLife },
];

function getPutriIllustration(name) {
  const competitionName = name.toLocaleLowerCase("id-ID");
  return PUTRI_ILLUSTRATIONS.find(({ keywords }) =>
    keywords.some((keyword) => competitionName.includes(keyword)),
  )?.src;
}

function Action({ href, variant, children }) {
  const cls = `cc-btn cc-btn-${variant}`;
  return href ? (
    <a className={cls} href={href} target="_blank" rel="noreferrer">{children}</a>
  ) : (
    <button type="button" className={cls}>{children}</button>
  );
}

function LevelCard({ href, level, label }) {
  return (
    <a className={`lv-card lv-card--${level}`} href={href} aria-label={`Lihat lomba jenjang ${label}`}>
      <img className="lv-frame" src={LEVEL_FRAMES[level]} alt="" />
    </a>
  );
}

function CompetitionCard({ item, illustration }) {
  return (
    <div className={`cc-card${illustration ? " cc-card--illustrated" : ""}`}>
      <img className="cc-frame" src={competitionCardFrame} alt="" />
      {illustration && <img className="cc-art" src={illustration} alt="" loading="lazy" decoding="async" />}
      <div className="cc-content">
        <p className="cc-campus">{item.campus}</p>
        <h3 className="cc-name">{item.name}</h3>
        <div className="cc-actions">
          <Action href={item.registration} variant="fill">Registration</Action>
          <Action href={item.rulebook} variant="outline">Rulebook</Action>
        </div>
      </div>
    </div>
  );
}

export default function CompetitionPage({ gender, level }) {
  const g = GENDERS.find((x) => x.key === gender) ?? GENDERS[0];
  const availableLevels = LEVELS;
  const lv = availableLevels.find((x) => x.key === level);
  const base = `#/competition/${g.key}`;
  const items = lv ? COMPETITIONS[g.key]?.[lv.key] ?? [] : [];

  return (
    <div className="site-shell competition-page">
      {/* daftar jenjang -> kembali ke landing; daftar lomba -> kembali ke daftar jenjang */}
      <BackButton href={lv ? base : "#competitions"} label={lv ? "Kembali ke pilihan jenjang" : "Kembali ke halaman utama"} />

      <main className="cp-main">
        <ScrollReveal as="h1" variant="title" className="section-title cp-title">COMPETITION</ScrollReveal>

        {lv ? (
          <div className="cp-head">
            <p className="cp-pill">{lv.label}</p>
            <p className="cp-sub">Kategori {g.label}</p>
          </div>
        ) : (
          <nav className="cp-tabs" aria-label="Pilih kategori">
            {GENDERS.map((x) => (
              <a
                key={x.key}
                className="cp-tab"
                href={`#/competition/${x.key}`}
                aria-current={x.key === g.key ? "page" : undefined}
              >
                {x.label}
              </a>
            ))}
          </nav>
        )}

        {/* key = ganti kategori/jenjang -> animasi masuk diulang */}
        {lv ? (
          items.length ? (
            <div className="cp-grid" key={`${g.key}-${lv.key}`}>
              {items.map((item, i) => (
                <ScrollReveal className="cc-wrap" delay={(i % 4) * 90} key={`${item.campus}-${item.name}-${i}`}>
                  <CompetitionCard
                    item={item}
                    illustration={g.key === "putri" ? getPutriIllustration(item.name) : undefined}
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="cp-empty">Coming soon!</p>
          )
        ) : (
          <div className="lv-grid" key={g.key}>
            {availableLevels.map((l, i) => (
              <ScrollReveal className="lv-wrap" delay={i * 110} variant="zoom" key={l.key}>
                <LevelCard href={`${base}/${l.key}`} level={l.key} label={l.label} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}