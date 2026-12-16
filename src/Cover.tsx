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
  onStart,
  onContinue,
  onNew,
}: {
  character: Character | null;
  onStart: () => void;
  onContinue: () => void;
  onNew: () => void;
}) {
  const middle = character ?? defaultCharacter();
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
          <Pet pet={middle} style={{ width: 120, height: 195 }} label={character ? `${character.name}'s pal` : undefined} />
          <Pet pet={friendBunny} style={{ width: 96, height: 156 }} />
        </div>
        <div className="actions">
          {character ? (
            <>
              <button type="button" className="btn primary block" onClick={onContinue}>
                <Icon name="play" /> Continue as {character.name}
              </button>
              <button type="button" className="btn block" onClick={onNew}>
                Make a new pal
              </button>
            </>
          ) : (
            <button type="button" className="btn primary block" onClick={onStart}>
              <Icon name="play" /> Start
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
