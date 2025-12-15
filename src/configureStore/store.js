import {createStore} from "redux";
import {profileReducer} from "../reducer/profileReducer.js";

const initialState = {
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster',
        followers: 0,
        following: 0
}

export const store = createStore(profileReducer, initialState);