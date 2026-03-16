import { useQuery } from "@tanstack/react-query";
import type { Tea } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllTeas() {
  const { actor, isFetching } = useActor();
  return useQuery<Tea[]>({
    queryKey: ["teas"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTeas();
    },
    enabled: !!actor && !isFetching,
  });
}
