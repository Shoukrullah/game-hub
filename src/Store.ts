import { create } from "zustand";
import { Genre_Shape } from "./hooks/useGenre";
import { PlatForms } from "./hooks/usePlatform";


export interface GameQuery {
  genre?: Genre_Shape | null;
  platform?: PlatForms | null;
  search?: string | null;
  sort?: PlatForms | null;
}

interface Store {
  gameQuery: GameQuery;
  onUpdateGenre: (genre: Genre_Shape) => void;
  onUpdatePlatform: (platform: PlatForms) => void;
  onUpdateSearch: (search: string) => void;
  onUpdateSort: (sort: PlatForms) => void;
  isDarkTrue?: boolean;
  onDarkUpdate: (isTrue:boolean)=> void;
}

const useStore = create<Store>((set) => ({
  gameQuery: {} as GameQuery,
  isDarkTrue: true,
  onDarkUpdate: (isTrue)=> set(state=> ({...state,isDarkTrue: !isTrue ? true: false})),
  onUpdateSearch: (search) => set((state) => ({ gameQuery: { search } })),
  onUpdateGenre: (genre) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, genre } })),
  onUpdatePlatform: (platform) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, platform } })),
  onUpdateSort: (sort) =>
    set((state) => ({ gameQuery: { ...state.gameQuery, sort } })),
}));

export default useStore;
