import {createContext} from "react";
interface ShmitterContextType {
    user: { name: string; avatar: string };
    stats: { followers: number; following: number };
    changeAvatar: (url: string) => void;
    changeName: (name: string) => void;
    increaseParam: (param: 'followers' | 'following') => void;
    decreaseParam: (param: 'followers' | 'following') => void;
}
export const ShmitterContext = createContext<ShmitterContextType | null>(null);