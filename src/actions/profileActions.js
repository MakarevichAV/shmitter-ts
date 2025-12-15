export const CHANGE_AVATAR = 'changeAvatar';
export const CHANGE_NAME = 'changeName';
export const INCREASE_PARAM = 'increaseParam';
export const DECREASE_PARAM = 'decreaseParam';

export const changeAvatar = (url) => ({
    type: CHANGE_AVATAR,
    payload: url
})
export const changeName = (name) => ({
    type: CHANGE_NAME,
    payload: name
})
export const increaseParam = (param) => ({
    type: INCREASE_PARAM,
    payload: param
})
export const decreaseParam = (param) => ({
    type: DECREASE_PARAM,
    payload: param
})