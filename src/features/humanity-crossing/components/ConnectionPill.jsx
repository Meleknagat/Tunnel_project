import { setState, useStore } from "../state/store";
import { useT } from "../hooks/useT";
import { Icon } from "./Icon";

const ICON = { online: "wifi", degraded: "wifi-low", offline: "wifi-off", reconnecting: "wifi" };

/** Always-visible connection state as a small signal plate: icon + word, never colour alone. */
export function ConnectionPill() {
  const net = useStore((s) => s.net);
  const t = useT();
  return (
    <span className={`signal-plate signal-plate--${net}`} title={t(`net.${net}.detail`)}>
      <span className="signal-plate__aspect" aria-hidden="true">
        <Icon name={ICON[net]} size={14} />
      </span>
      <span className="signal-plate__text">{t(`net.short.${net}`)}</span>
    </span>
  );
}

export function LanguageToggle() {
  const lang = useStore((s) => s.lang);
  const t = useT();
  const set = (value) => setState({ lang: value });
  return (
    <div className="segmented" role="group" aria-label={t("settings.language")}>
      {["fr", "en"].map((value) => (
        <button key={value} type="button" aria-pressed={lang === value} onClick={() => set(value)}>
          <Icon name={value === "fr" ? "flag-fr" : "flag-uk"} size={16} />
          <span>{value.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
