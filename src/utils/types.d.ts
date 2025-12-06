export interface Stats {
    followers: number;
    following: number;
}

export interface User {
    avatar: string;
    name: string;
}

export interface ContextTypes {
    user: User;
    stats: Stats;
    changeAvatar: (url: string) => void;
    changeName: (name: string) => void;
    increaseParam: (param: keyof Stats) => void;
    decreaseParam: (param: keyof Stats) => void;
}