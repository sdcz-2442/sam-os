// Sam's own terminal commands: animals, a standup and a way to hire her.
// Terminal copy stays English in every language, like the rest of the shell.

export const SEAL_ART = String.raw`
       .-""-.
      / o  o \
     (   __   )___
      \  \/       '-.
       '-.__         '.
            '--.__  __)
                  ''`;

const DOG_ART = String.raw`
   / \__
  (    @\___
  /         O
 /   (_____/
/_____/   U`;

const CAPYBARA_ART = String.raw`
       _______
   ___/  o    \__
  /              '>
 |   __     ___ /
 |__|  |___|  ||`;

const SEAL_FACTS = [
  "Elephant seals can stay underwater for almost two hours.",
  "Harbor seals can nap underwater and surface to breathe without fully waking up.",
  "A seal's whiskers can follow the wake of a fish that swam by seconds earlier.",
  "Harp seal pups are born with white fur that helps them hide on the ice.",
  "Seals sleep, eat and even give birth on ice floes. Excellent remote workers.",
  "Grey seals can recognise each other's voices, like a team on a noisy call.",
];

const STANDUPS = [
  ["Yesterday: shipped a feature and wrote its tests.", "Today: talking to users before writing more code.", "Blockers: a seal is in the meeting."],
  ["Yesterday: refined the backlog with the team.", "Today: pairing on the API.", "Blockers: none, the seal approved the sprint goal."],
  ["Yesterday: fixed a bug in production before anyone noticed.", "Today: writing down why it happened.", "Blockers: Lily wants a walk."],
];

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

const Art = ({ art, lines }: { art: string; lines: string[] }) => (
  <span className="term-pre">
    <span className="term-blue">{art.replace(/^\n/, "")}</span>
    {"\n"}
    {lines.map((line) => (
      <span key={line} className="term-log-line">
        {line}
      </span>
    ))}
  </span>
);

export const FUN_HELP: Array<[string, string]> = [
  ["seal", "arf arf"],
  ["woof", "a good dog"],
  ["capybara", "ok I pull up"],
  ["standup", "today's standup"],
  ["hire sam", "the best command"],
  ["git blame", "find out who did it"],
];

// Returns the output for a fun command, or null when the command is not one.
export const runFunCommand = (
  command: string,
  args: string[],
  openMail: () => void,
): React.ReactNode | null => {
  switch (command) {
    case "seal":
      return <Art art={SEAL_ART} lines={["arf arf 🦭", pick(SEAL_FACTS)]} />;
    case "woof":
      return <Art art={DOG_ART} lines={["woof! Lily says hi 🐾"]} />;
    case "capybara":
      return <Art art={CAPYBARA_ART} lines={["ok I pull up"]} />;
    case "standup":
      return (
        <span className="term-pre">
          {pick(STANDUPS).map((line) => (
            <span key={line} className="term-log-line">
              {line}
            </span>
          ))}
        </span>
      );
    case "hire":
      if (args[0]?.toLowerCase() !== "sam") return `hire: who? Try "hire sam".`;
      openMail();
      return "Great choice. Opening Mail… ✉️";
    case "blame":
      return "It was the seal. 🦭";
    default:
      return null;
  }
};
