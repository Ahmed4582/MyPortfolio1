import { useEffect, useState } from "react";
import type { BuildStats } from "../lib/buildStats";

type State = { status: "loading" } | { status: "ready"; stats: BuildStats } | { status: "unavailable" };

export const useBuildStats = () => {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/build-stats.json", { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<BuildStats>) : Promise.reject(new Error(String(response.status)))))
      .then((stats) => setState({ status: "ready", stats }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ status: "unavailable" });
      });
    return () => controller.abort();
  }, []);

  return state;
};
