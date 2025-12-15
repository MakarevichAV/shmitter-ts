import {CHANGE_AVATAR, CHANGE_NAME, DECREASE_PARAM, INCREASE_PARAM} from "../actions/profileActions.js";

export const profileReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, avatar: action.payload || state.avatar};
        case CHANGE_NAME:
            return {...state, name: action.payload || state.name};
        case INCREASE_PARAM:
            return {...state, [action.payload]: state[action.payload] + 1};
        case DECREASE_PARAM:
            return {...state, [action.payload]: state[action.payload] - 1 < 0 ? 0 : state[action.payload] - 1};
        default:
            return state;
    }
}