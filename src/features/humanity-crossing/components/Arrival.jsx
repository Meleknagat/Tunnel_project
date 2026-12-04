import { OFFICIAL_EVENTS } from "../data/events";
import { DISCOVERIES } from "../data/discoveries";
import { beginOfflineMap, exitToIntro, openFamily, startJourney } from "../state/journey";
import { useStore } from "../state/store";
import { useT } from "../hooks/useT";
import { Icon } from "./Icon";
import { Brand, TitleBlock } from "./Sheet";

/** End of the crossing: what happened, what was found, what is saved. */
export function Arrival() {
  const t = useT();
  const fired = useStore((s) => s.journey.fired);
  const mode = useStore((s) => s.journey.mode);
  const net = useStore((s) => s.net);
  const games = useStore((s) => s.games);
  const quizBest = Math.max(0, ...Object.values(games.quiz.best));
  const memoryBest = Math.max(0, ...Object.values(games.memory.best).map((b) => b.score ?? 0));

  return (
    <main id="main" className="arrival page">
      <header className="masthead">
        <Brand subtitle="The Humanity Crossing" />
      </header>
      <section className="sheet arrival__card" aria-labelledby="arrival-title">
        <p className="kicker">{t("arrival.kicker")}</p>
        <h1 id="arrival-title">{t("arrival.title")}</h1>
        <p className="lead">{t("arrival.text")}</p>

        <h2>{t("arrival.events")}</h2>
        <ul className="checklist">
          {OFFICIAL_EVENTS.map((event) => (
            <li key={event.id} className={fired.includes(event.id) ? "is-ok" : ""}>
              <span className={`disc disc--static disc--official${fired.includes(event.id) ? " is-done" : ""}`} aria-hidden="true">
                {event.number}
              </span>
              <span>{t(`event.${event.id}.title`)}</span>
              <span className="checklist__meta">{fired.includes(event.id) ? t("arrival.done") : t("arrival.missed")}</span>
            </li>
          ))}
        </ul>

        <div className="arrival__stats">
          <div>
            <strong>
              {games.found.length}/{DISCOVERIES.length}
            </strong>
            <span>{t("arrival.discoveries")}</span>
          </div>
          <div>
            <strong>{quizBest}</strong>
            <span>{t("arrival.quiz")}</span>
          </div>
          <div>
            <strong>{games.build.completed.length}/3</strong>
            <span>{t("arrival.build")}</span>
          </div>
          <div>
            <strong>{memoryBest}</strong>
            <span>{t("arrival.memory")}</span>
          </div>
        </div>
        <p className="muted">{t("arrival.saved")}</p>

        <div className="intro__actions">
          <button type="button" className="button button--primary" onClick={() => (net === "offline" ? beginOfflineMap() : startJourney(mode))}>
            <Icon name="loop" size={18} />
            {t("arrival.again")}
          </button>
          <button type="button" className="button button--ghost" onClick={() => openFamily("hub")}>
            <Icon name="dice" size={18} />
            {t("hud.family")}
          </button>
          <button type="button" className="button button--ghost" onClick={exitToIntro}>
            <Icon name="exit" size={18} />
            {t("arrival.home")}
          </button>
        </div>
      </section>
      <TitleBlock sheet="04" />
    </main>
  );
}
