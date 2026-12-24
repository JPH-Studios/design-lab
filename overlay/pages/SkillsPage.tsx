import { useMemo, useState } from "react";
import {
  searchSkills,
  skillBuildsVersion,
  type DesignSkill,
} from "../data/skillLibrary";

export type SkillVersion = {
  skillId: string;
  label: string;
};

type Props = {
  activeIds: string[];
  onToggle: (id: string) => void;
  onRebuild: () => void;
  versions: SkillVersion[];
  activeVersionId: string | null;
  onShowVersion: (skillId: string) => void;
  onKeepVersion: () => void;
  surface?: "site" | "app";
};

export function SkillsPage({
  activeIds,
  onToggle,
  onRebuild,
  versions,
  activeVersionId,
  onShowVersion,
  onKeepVersion,
  surface = "site",
}: Props) {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => searchSkills(query), [query]);
  const buildable = activeIds.filter((id) => {
    const skill = rows.find((s) => s.id === id) ?? searchSkills("").find((s) => s.id === id);
    return skill ? skillBuildsVersion(skill, surface) : false;
  }).length;

  return (
    <div className="dl-page">
      <header className="dl-page-header">
        <h2>Skills</h2>
        <p>Suchen, aktivieren, neu bauen.</p>
      </header>

      <section className="dl-card">
        <label className="dl-label">
          Skills suchen
          <input
            className="dl-field"
            type="search"
            value={query}
            placeholder="Suchen"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="dl-skill-actions">
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={onRebuild}
            disabled={activeIds.length === 0}
          >
            Neu bauen
          </button>
          <p className="dl-muted">
            {activeIds.length ? `${activeIds.length} aktiv` : "Skill wählen"}
          </p>
        </div>
      </section>

      {versions.length ? (
        <section className="dl-card">
          <h3 className="dl-h3">Versionen</h3>
          <div className="dl-chips">
            {versions.map((v) => (
              <button
                key={v.skillId}
                type="button"
                className="dl-btn"
                data-locked={activeVersionId === v.skillId ? "true" : undefined}
                onClick={() => onShowVersion(v.skillId)}
              >
                {v.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="dl-btn dl-btn-primary"
            onClick={onKeepVersion}
            disabled={!activeVersionId}
          >
            Behalten
          </button>
        </section>
      ) : null}

      <div className="dl-grid-2">
        {rows.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            builds={skillBuildsVersion(skill, surface)}
            active={activeIds.includes(skill.id)}
            onToggle={() => onToggle(skill.id)}
          />
        ))}
      </div>
      {!rows.length ? (
        <p className="dl-muted">Kein Treffer.</p>
      ) : null}
      {buildable === 0 && activeIds.length > 0 ? (
        <p className="dl-muted">Kein Rezept. Keine Version.</p>
      ) : null}
    </div>
  );
}

function SkillCard({
  skill,
  builds,
  active,
  onToggle,
}: {
  skill: DesignSkill;
  builds: boolean;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="dl-card" data-active={active ? "true" : "false"}>
      <header className="dl-skill-head">
        <h3 className="dl-h3">{skill.name}</h3>
        <span className="dl-badge">
          {builds ? "Version" : "Lesen"}
        </span>
      </header>
      <p className="dl-muted">{skill.summary}</p>
      <button
        type="button"
        className={active ? "dl-btn dl-btn-primary" : "dl-btn"}
        onClick={onToggle}
      >
        {active ? "Aktiv" : "Aktivieren"}
      </button>
    </article>
  );
}
