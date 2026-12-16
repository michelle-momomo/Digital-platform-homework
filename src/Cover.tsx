import { defaultCharacter, type Character } from "./avatar";
import { Icon, Pet } from "./pixel/Pixel";

const friendDog: Character = {
  ...defaultCharacter(),
  animal: "dog",
  gender: "boy",
  top: "jersey",
  topc: "Black",
  bottom: "jorts",
  botc: "Denim",
  shoes: "skate",
  shoec: "White",
  acc: "cap",
  fur: "banana",
};
const friendBunny: Character = {
  ...defaultCharacter(),
  animal: "bunny",
  top: "velour",
  topc: "Baby pink",
  bottom: "pleated",
  botc: "White",
  shoes: "furry",
  shoec: "White",
  acc: "butterfly",
  fur: "snow",
};

export function Cover({
  character,
  stars,
  onStart,
  onContinue,
  onNew,
}: {
  character: Character | null;
  stars: number;
  onStart: () => void;
  onContinue: () => void;
  onNew: () => void;
}) {
  // The cover always shows the same three pals, whatever the player made.
  const middle = defaultCharacter();
  return (
    <div className="screen cover">
      <div className="scroll">
        <span className="kicker">DIGITAL PLATFORMS · ESSEC</span>
        <h1 className="title-px">
          GUEST
          <br />
          SESSIONS
        </h1>
        <div className="cover-stage box">
          <span className="spark" style={{ left: "12%", top: "18%" }} />
          <span className="spark" style={{ right: "14%", top: "30%", animationDelay: ".6s" }} />
          <Pet pet={friendDog} style={{ width: 96, height: 156 }} />
          <Pet pet={middle} style={{ width: 120, height: 195 }} />
          <Pet pet={friendBunny} style={{ width: 96, height: 156 }} />
        </div>
        <div className="actions">
          {character ? (
            <>
              <p className="lbl welcome">
                Welcome back, {character.name} · {stars} {stars === 1 ? "star" : "stars"}
              </p>
              <button type="button" className="btn primary block" onClick={onContinue}>
                <Icon name="play" /> Keep playing
              </button>
              <button type="button" className="btn block" onClick={onNew}>
                New here? Make your own pal
              </button>
            </>
          ) : (
            <button type="button" className="btn primary block" onClick={onStart}>
              <Icon name="play" /> Start: make your pal
            </button>
          )}
        </div>
        <div className="how">
          {(
            [
              ["heart", "Dress up your pixel pal"],
              ["map", "Pick a guest session island"],
              ["star", "Clear 6 levels, earn stars"],
            ] as const
          ).map(([icon, text]) => (
            <div key={text} className="box" style={{ boxShadow: "var(--sh-tile)" }}>
              <Icon name={icon} />
              {text}
            </div>
          ))}
        </div>
        <p className="credit">
          An interactive review of the guest speaker sessions · MSc Marketing Management &amp; Digital, ESSEC
          Asia-Pacific · Prof. Madina Kalyayeva's Digital Platforms course · made by Sijie Du
        </p>
      </div>
    </div>
  );
}
