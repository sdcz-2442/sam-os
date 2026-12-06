"use client";

import { useState } from "react";
import backlog from "@/content/backlog.json";
import { tx } from "@/lib/i18n";
import { useOsLanguage } from "./os-i18n";

// The site's own backlog (docs/FEATURES.md) as a Reminders app: every ticket is a
// user story with acceptance criteria, grouped by status. It shows how SamOS is
// planned and built, ticket by ticket.

type Ticket = { id: string; title: string; status: string; story: string; acceptance: string };
type ListId = "doing" | "todo" | "done";

const tickets = backlog as Ticket[];
const listOf = (ticket: Ticket): ListId =>
  ticket.status === "done" ? "done" : ticket.status === "doing" || ticket.status === "review" ? "doing" : "todo";

const LIST_COLORS: Record<ListId, string> = { doing: "#ff9f0a", todo: "#0a84ff", done: "#34c759" };

// Backticks in the backlog become code.
const Inline = ({ text }: { text: string }) => (
  <>
    {text.split(/(`[^`]+`)/g).map((part, index) =>
      part.startsWith("`") ? <code key={index}>{part.slice(1, -1)}</code> : part,
    )}
  </>
);

export default function RemindersApp() {
  const language = useOsLanguage();
  const t = (de: string, en: string, es: string, ca: string, it: string) => tx(language, de, en, es, ca, it);
  const names: Record<ListId, string> = {
    doing: t("In Arbeit", "In progress", "En curso", "En curs", "In corso"),
    todo: t("Geplant", "Planned", "Planificado", "Planificat", "Pianificato"),
    done: t("Erledigt", "Done", "Hecho", "Fet", "Fatto"),
  };
  const lists: ListId[] = ["doing", "todo", "done"];
  const counts = Object.fromEntries(lists.map((id) => [id, tickets.filter((ticket) => listOf(ticket) === id).length]));
  const [active, setActive] = useState<ListId>(counts.doing > 0 ? "doing" : "todo");
  const [open, setOpen] = useState<string | null>(null);
  const shown = tickets.filter((ticket) => listOf(ticket) === active);

  return (
    <div className="reminders-app">
      <aside className="reminders-side">
        <p className="reminders-lead">
          {t(
            "Das Backlog dieser Website, als User Stories.",
            "The backlog of this site, as user stories.",
            "El backlog de esta web, como historias de usuario.",
            "El backlog d'aquest web, com a històries d'usuari.",
            "Il backlog di questo sito, come user story.",
          )}
        </p>
        {lists.map((id) => (
          <button
            key={id}
            type="button"
            className={active === id ? "active" : undefined}
            aria-pressed={active === id}
            onClick={() => setActive(id)}
          >
            <span className="reminders-dot" style={{ background: LIST_COLORS[id] }} aria-hidden="true" />
            {names[id]}
            <b>{counts[id]}</b>
          </button>
        ))}
      </aside>
      <section className="reminders-list" aria-label={names[active]}>
        <h2 style={{ color: LIST_COLORS[active] }}>{names[active]}</h2>
        <ul>
          {shown.map((ticket) => (
            <li key={ticket.id}>
              <span
                className={`reminders-check ${ticket.status === "done" ? "checked" : ""}`}
                style={{ borderColor: LIST_COLORS[listOf(ticket)] }}
                aria-hidden="true"
              />
              <div>
                <button
                  type="button"
                  className="reminders-title"
                  aria-expanded={open === ticket.id}
                  onClick={() => setOpen(open === ticket.id ? null : ticket.id)}
                >
                  <small>{ticket.id}</small> {ticket.title}
                </button>
                {ticket.story ? (
                  <p className="reminders-story">
                    <Inline text={ticket.story} />
                  </p>
                ) : null}
                {open === ticket.id && ticket.acceptance ? (
                  <p className="reminders-acceptance">
                    <b>{t("Akzeptanzkriterien", "Acceptance criteria", "Criterios de aceptación", "Criteris d'acceptació", "Criteri di accettazione")}:</b>{" "}
                    <Inline text={ticket.acceptance} />
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
