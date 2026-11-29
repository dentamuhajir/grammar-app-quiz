import { useId, useState } from "react";
import type { MultiQuizFilter } from "../grammar/generator";
import type { SentencePracticeMode } from "../grammar/practiceMode";
import {
  copySentenceFilter,
  matchingSentencePreset,
  selectSentenceFocus,
  SENTENCE_FOCUS_GROUPS,
  SENTENCE_PRESETS,
  STARTER_SENTENCE_FILTER,
} from "../grammar/sentenceSettings";

export function SentenceSidebar({
  filter,
  generalFilter,
  practiceMode,
  summaryText,
  onSelect,
  onOpenSettings,
}: {
  filter: MultiQuizFilter;
  generalFilter: MultiQuizFilter;
  practiceMode: SentencePracticeMode;
  summaryText: string;
  onSelect: (filter: MultiQuizFilter, mode: SentencePracticeMode, general: MultiQuizFilter) => void;
  onOpenSettings: () => void;
}) {
  const [search, setSearch] = useState("");
  const focusGroupName = useId();
  const presetGroupName = useId();
  const activePreset = matchingSentencePreset(filter);
  const isDefault = activePreset?.id === "basic" && practiceMode === "arrange";
  const normalizedQuery = search.trim().toLowerCase();

  const visibleGroups = SENTENCE_FOCUS_GROUPS.map(group => ({
    ...group,
    items: group.items.filter(item =>
      !normalizedQuery ||
      item.label.toLowerCase().includes(normalizedQuery) ||
      item.sublabel.toLowerCase().includes(normalizedQuery) ||
      (item.value ?? "general").toLowerCase().includes(normalizedQuery)
    ),
  })).filter(group => group.items.length > 0);

  function chooseFocus(focus: MultiQuizFilter["focus"]) {
    const general = filter.focus ? generalFilter : { ...filter, focus: undefined, focusPattern: undefined };
    const next = selectSentenceFocus(filter, general, focus);
    onSelect(next, "arrange", general);
  }

  function choosePreset(presetFilter: MultiQuizFilter) {
    const next = copySentenceFilter(presetFilter);
    onSelect(next, practiceMode, next);
  }

  function resetAll() {
    const starter = copySentenceFilter(STARTER_SENTENCE_FILTER);
    onSelect(starter, "arrange", starter);
  }

  return (
    <aside className="sentence-settings-sidebar sentence-nav-sidebar" aria-labelledby="sentence-nav-title">
      <div className="sentence-settings-header">
        <div className="sentence-settings-title-row">
          <h2 id="sentence-nav-title">Fokus latihan</h2>
          {!isDefault && (
            <button
              type="button"
              className="sentence-settings-reset"
              title="Reset ke paket Dasar"
              onClick={resetAll}
            >
              Reset
            </button>
          )}
        </div>
        <p>Pilih paket umum atau topik kalimat khusus.</p>
        <div className="topics-search-box">
          <input
            type="search"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Cari fokus (mis. modal, gerund, if)…"
            aria-label="Cari fokus kalimat"
          />
          {search && (
            <button
              type="button"
              className="topics-search-clear"
              onClick={() => setSearch("")}
              aria-label="Bersihkan pencarian"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="sentence-settings-body">
        <div className="sheet-form topics-filter-list">
          {!normalizedQuery && !filter.focus && (
            <fieldset className="sentence-filter-group sentence-sidebar-presets">
              <legend className="sentence-sidebar-subhead">Paket cepat</legend>
              <div className="sentence-sidebar-preset-grid" role="radiogroup" aria-label="Paket latihan">
                {SENTENCE_PRESETS.map(preset => (
                  <label
                    key={preset.id}
                    className={`sentence-sidebar-preset-chip ${activePreset?.id === preset.id ? "active" : ""}`}
                    title={preset.description}
                  >
                    <input
                      type="radio"
                      name={presetGroupName}
                      value={preset.id}
                      checked={activePreset?.id === preset.id}
                      onChange={() => choosePreset(preset.filter)}
                    />
                    <span>{preset.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset className="sentence-filter-group">
            <legend className="topics-nav-legend">Daftar fokus kalimat</legend>
            {visibleGroups.length === 0 && (
              <p className="topics-search-empty">Fokus tidak ditemukan.</p>
            )}
            {visibleGroups.map(group => {
              const hasActive = group.items.some(item => item.value === filter.focus);
              return (
                <details
                  key={group.label}
                  className={`topics-filter-group${hasActive ? " has-active" : ""}`}
                  open={Boolean(normalizedQuery) || hasActive || group.label === "Kalimat dasar"}
                >
                  <summary>
                    <span className="topics-group-title">
                      <span>{group.label}</span>
                      {hasActive && <span className="topics-group-active-dot" aria-hidden="true" />}
                    </span>
                    <span className="topics-group-meta">
                      <span className="topics-group-count">{group.items.length}</span>
                      <svg
                        className="topics-group-chevron"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m3 4.5 3 3 3-3" />
                      </svg>
                    </span>
                  </summary>
                  <div className="topics-group-items" role="radiogroup" aria-label={group.label}>
                    {group.items.map(item => {
                      const val = item.value ?? "general";
                      const isSelected = filter.focus === item.value;
                      return (
                        <label
                          key={val}
                          className="sentence-compact-choice topics-nav-choice"
                        >
                          <input
                            type="radio"
                            name={focusGroupName}
                            value={val}
                            checked={isSelected}
                            onChange={() => chooseFocus(item.value)}
                          />
                          <span className="topics-nav-text">
                            <strong>{item.label}</strong>
                            <small>{item.sublabel}</small>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </fieldset>
        </div>
      </div>

      <div className="sentence-sidebar-footer">
        <div className="sentence-sidebar-summary">
          <span className="sentence-sidebar-summary-label">Filter aktif</span>
          <span className="sentence-sidebar-summary-text" title={summaryText}>{summaryText}</span>
        </div>
        <button
          type="button"
          className="sentence-sidebar-customize-btn"
          onClick={onOpenSettings}
        >
          <span>⚙ Atur pola &amp; filter…</span>
        </button>
      </div>
    </aside>
  );
}
