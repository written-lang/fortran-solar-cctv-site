"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

const storageKey = "fortran-cookie-consent";
const openSettingsEvent = "fortran:open-cookie-settings";
const consentChangedEvent = "fortran:cookie-consent-changed";
type ConsentChoice = "essential";

function getConsentSnapshot(): ConsentChoice | "unavailable" | null {
  try {
    const savedChoice = window.localStorage.getItem(storageKey);
    return savedChoice === "essential" ? savedChoice : null;
  } catch {
    return "unavailable";
  }
}

function subscribeToConsent(callback: () => void) {
  window.addEventListener(consentChangedEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(consentChangedEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

export function CookieConsent() {
  const choice = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, () => null);
  const [isOpen, setIsOpen] = useState(false);
  const [dismissedWithoutSaving, setDismissedWithoutSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const openSettings = () => setIsOpen(true);
    window.addEventListener(openSettingsEvent, openSettings);
    return () => window.removeEventListener(openSettingsEvent, openSettings);
  }, []);

  function saveChoice(nextChoice: ConsentChoice) {
    try {
      window.localStorage.setItem(storageKey, nextChoice);
      window.dispatchEvent(new Event(consentChangedEvent));
      setError("");
      setIsOpen(false);
    } catch {
      setError("Your choice could not be saved in this browser.");
    }
  }

  if (dismissedWithoutSaving) return null;
  if (choice !== null && choice !== "unavailable" && !isOpen) return null;

  return (
    <aside className="cookie-banner" role="region" aria-labelledby="cookie-title">
      <p className="eyebrow">YOUR PRIVACY</p>
      <h2 id="cookie-title">Cookie preferences</h2>
      <p>
        This preview uses essential browser storage only. Optional analytics and marketing cookies are not active.
      </p>
      {choice === "unavailable" && <p className="cookie-error" role="status">Saved preferences are unavailable in this browser.</p>}
      {error && <p className="cookie-error" role="alert">{error}</p>}
      <div className="cookie-actions">
        <button className="cookie-button cookie-button-primary" type="button" onClick={() => saveChoice("essential")}>
          Continue with essential only
        </button>
      </div>
      {error && <button className="cookie-button cookie-button-secondary cookie-continue" type="button" onClick={() => setDismissedWithoutSaving(true)}>Continue without saving</button>}
      <Link className="cookie-privacy-link" href="/privacy">Read our privacy notice</Link>
    </aside>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      className="cookie-settings-trigger"
      type="button"
      onClick={() => window.dispatchEvent(new Event(openSettingsEvent))}
    >
      Cookie notice
    </button>
  );
}
