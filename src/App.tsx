import { useEffect } from "react";
import { Cover } from "./Cover";
import { PlayView } from "./PlayView";
import { Admin, Creator, IslandClear, RegionPath, SpriteSheet, WorldMap, isCardPath, levelFrom, regionFrom, useRoute } from "./screens";
import { useGame, StoreProvider } from "./store";
import { levelKey } from "./storage";
import "./tokens.css";
import "./game.css";

function Shell() {
  const { path, go } = useRoute();
  const game = useGame();
  const region = regionFrom(path);
  const level = levelFrom(path, region);
  const index = region && level ? region.levels.findIndex((item) => item.id === level.id) : -1;
  const unlocked =
    !!region &&
    !!level &&
    (index === 0 || !!game.save.levels[levelKey(region.id, region.levels[index - 1].id)]);
  useEffect(() => {
    // Unknown addresses go to the nearest real page instead of keeping a wrong URL.
    const known = ["/", "/map", "/new", "/edit", "/admin", "/sprites"];
    const replace = (to: string) => {
      window.history.replaceState({}, "", to);
      window.dispatchEvent(new PopStateEvent("popstate"));
    };
    if (!known.includes(path) && !path.startsWith("/region/")) {
      replace(game.save.character ? "/map" : "/");
      return;
    }
    if (!game.save.character) {
      if (path !== "/" && path !== "/new" && path !== "/admin" && path !== "/sprites") replace("/");
      return;
    }
    if (path.startsWith("/region/") && !region) {
      replace("/map");
      return;
    }
    if (region && /\/level\//.test(path) && !level) {
      replace(`/region/${region.id}`);
      return;
    }
    const allClear = !!region && region.levels.every((item) => game.save.levels[levelKey(region.id, item.id)]);
    if (region?.locked) go("/map");
    else if (region && level && !unlocked) go(`/region/${region.id}`);
    else if (region && isCardPath(path) && !allClear) replace(`/region/${region.id}`);
  }, [path, region, level, unlocked, go, game.save.character, game.save.levels]);
  if (path === "/admin") return <Admin />;
  if (path === "/sprites") return <SpriteSheet />;
  if (path === "/edit" || path === "/new") {
    const startsOver = path === "/new" && !!game.save.character && Object.keys(game.save.levels).length > 0;
    return (
      <Creator
        key={path}
        initial={path === "/edit" ? game.save.character : null}
        startsOver={startsOver}
        onCancel={() => go(game.save.character ? (path === "/edit" ? "/map" : "/") : "/")}
        onDone={(character) => {
          if (path === "/new") game.newPlayer(character);
          else game.setCharacter(character);
          window.history.replaceState({}, "", "/map");
          window.dispatchEvent(new PopStateEvent("popstate"));
        }}
      />
    );
  }
  if (path === "/" || !game.save.character) {
    return (
      <Cover
        character={game.save.character}
        onStart={() => go("/new")}
        onContinue={() => go("/map")}
        onNew={() => go("/new")}
      />
    );
  }
  if (region?.locked || (level && !unlocked)) return null;
  if (region && level) {
    const last = index === region.levels.length - 1;
    return (
      <PlayView
        key={`${region.id}/${level.id}`}
        region={region}
        level={level}
        index={index}
        muted={game.save.mute}
        onExit={() => go(`/region/${region.id}`)}
        onSave={(result) => {
          const wasClear = region.levels.every((item) => game.save.levels[levelKey(region.id, item.id)]);
          game.finishLevel(region.id, level.id, result);
          if (last && !wasClear) sessionStorage.setItem("party", region.id);
        }}
        onNext={() => go(last ? `/region/${region.id}/card` : `/region/${region.id}/level/${region.levels[index + 1].id}`)}
      />
    );
  }
  if (region && isCardPath(path)) {
    const party = sessionStorage.getItem("party") === region.id;
    if (party) sessionStorage.removeItem("party");
    return <IslandClear key={region.id} region={region} party={party} onMap={() => go("/map")} />;
  }
  if (region && !region.locked) {
    return (
      <RegionPath
        region={region}
        onMap={() => go("/map")}
        onEdit={() => go("/edit")}
        onPlay={(id) => go(`/region/${region.id}/level/${id}`)}
        onCard={() => go(`/region/${region.id}/card`)}
      />
    );
  }
  return <WorldMap onEdit={() => go("/edit")} onOpen={(r) => go(`/region/${r.id}`)} />;
}

export default function App() {
  return (
    <StoreProvider>
      <div className="app" id="main">
        <Shell />
      </div>
    </StoreProvider>
  );
}
