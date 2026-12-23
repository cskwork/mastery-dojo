"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { ThemeMode } from "@/components/dojo/AppShell";
import { saveProgress } from "@/components/dojo/useDomainProgress";
import { learningDomains, type LearningDomain } from "@/data/dojoDomain";
import { fillText } from "@/data/i18n/uiStrings";
import { readItem } from "@/lib/browserStore";
import { useLanguage, useT } from "@/lib/i18n";
import { mergeProgress, parseBackup, parseProgress, serializeBackup } from "@/lib/progress";

function downloadText(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // Give the browser time to start the download before the address goes away.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function BackupRow() {
  const t = useT();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<{ failed: boolean; text: string } | null>(null);

  function exportProgress() {
    const all = Object.fromEntries(learningDomains.map((domain) => [domain.id, parseProgress(readItem(domain.storageKey))]));
    const count = Object.values(all).filter((progress) => progress.attempts > 0).length;
    if (count === 0) {
      setStatus({ failed: true, text: t("exportEmpty") });
      return;
    }
    const now = Date.now();
    downloadText(`mastery-dojo-${new Date(now).toISOString().slice(0, 10)}.json`, serializeBackup(all, now));
    setStatus({ failed: false, text: fillText(t("exportDone"), { count }) });
  }

  async function importProgress(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    const backup = await file.text().then(
      (text) => parseBackup(text, learningDomains),
      () => null
    );
    // Clearing the field lets the learner pick the same file again.
    input.value = "";
    const imported = learningDomains.filter((domain) => backup?.[domain.id]);
    for (const domain of imported) saveProgress(domain, (current) => mergeProgress(current, backup![domain.id]));
    setStatus(
      imported.length > 0
        ? { failed: false, text: fillText(t("importDone"), { count: imported.length }) }
        : { failed: true, text: t("importInvalid") }
    );
  }

  return (
    <div className="md-backup">
      <dt>
        <strong>{t("backupTitle")}</strong>
        <small>{t("backupDesc")}</small>
      </dt>
      <dd>
        <button type="button" onClick={exportProgress}>
          {t("exportProgress")}
        </button>
        <button type="button" onClick={() => fileRef.current?.click()}>
          {t("importProgress")}
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden aria-label={t("importProgress")} onChange={importProgress} />
      </dd>
      <dd role="status" className={status?.failed ? "md-backup-status failed" : "md-backup-status"}>
        {status?.text}
      </dd>
    </div>
  );
}

export function SettingsDialog({
  domain,
  open,
  theme,
  soundEnabled,
  onClose,
  onToggleTheme,
  onToggleSound,
  onResetProgress
}: {
  domain: LearningDomain;
  open: boolean;
  theme: ThemeMode;
  soundEnabled: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onResetProgress: () => void;
}) {
  const t = useT();
  const { toggleLang } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [confirming, setConfirming] = useState(false);

  // Native <dialog> gives Escape-to-close, a focus trap, and focus return for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) setConfirming(false);
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="md-dialog"
      aria-labelledby="md-settings-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="md-dialog-inner">
        <header className="md-dialog-head">
          <h2 id="md-settings-title">{t("settings")}</h2>
          <button type="button" aria-label={t("closeSettings")} onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <dl className="md-settings">
          <div>
            <dt>
              <strong>{t("themeTitle")}</strong>
              <small>{t("themeDesc")}</small>
            </dt>
            <dd>
              <button type="button" onClick={onToggleTheme}>
                {theme === "dark" ? t("dark") : t("light")}
              </button>
            </dd>
          </div>
          <div>
            <dt>
              <strong>{t("soundTitle")}</strong>
              <small>{t("soundDesc")}</small>
            </dt>
            <dd>
              <button type="button" aria-pressed={soundEnabled} onClick={onToggleSound}>
                {soundEnabled ? t("on") : t("off")}
              </button>
            </dd>
          </div>
          <div>
            <dt>
              <strong>{t("languageTitle")}</strong>
              <small>{t("languageDesc")}</small>
            </dt>
            <dd>
              <button type="button" aria-label={t("toggleLanguage")} onClick={toggleLang}>
                {t("languageName")}
              </button>
            </dd>
          </div>
          <BackupRow key={String(open)} />
          <div className={confirming ? "md-danger confirming" : "md-danger"}>
            <dt>
              <strong>{t("resetProgressTitle")}</strong>
              <small>{confirming ? t("resetConfirm") : t("resetProgressDesc").replace("{brand}", domain.brand.primaryName)}</small>
            </dt>
            <dd>
              {confirming ? (
                <>
                  <button type="button" autoFocus onClick={() => setConfirming(false)}>
                    {t("cancel")}
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => {
                      setConfirming(false);
                      onResetProgress();
                    }}
                  >
                    {t("confirmReset")}
                  </button>
                </>
              ) : (
                <button type="button" className="danger" onClick={() => setConfirming(true)}>
                  {t("reset")}
                </button>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </dialog>
  );
}
