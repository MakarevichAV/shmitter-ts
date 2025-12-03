import {createContext} from "react";
interface ShmitterContextType {
    user: { name: string; avatar: string };
    stats: { followers: number; following: number };
    changeAvatar: (url: string) => void;
}
export const ShmitterContext = createContext<ShmitterContextType | null>(null);