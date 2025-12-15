import {useDispatch, useSelector} from "react-redux";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import {changeAvatar, changeName} from "../actions/profileActions.js";

const Avatar = ({size}: { size: string}) => {
    const dispatch = useDispatch();
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const name = useSelector(state => state.name);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const avatar = useSelector(state => state.avatar);
    return (
        <img
            onClick={() => {
                const url: string = prompt('Enter a new avatar URL')!
                dispatch(changeAvatar(url))
            }}
            onContextMenu={(e) => {
                e.preventDefault()
                const name: string = prompt('Enter a new name')!
                dispatch(changeName(name))
            }}
            className={`user-avatar ${size ?? ''}`}
            src={avatar}
            alt={name}
        />
    )
}

export default Avatar;