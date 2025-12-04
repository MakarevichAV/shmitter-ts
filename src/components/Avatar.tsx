import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";

const Avatar = ({size}: { size: string}) => {
    const {user, changeAvatar, changeName} = useContext(ShmitterContext)!

    return (
        <img
            onClick={() => {
                const url: string = prompt('Enter a new avatar URL')!
                changeAvatar(url)
            }}
            onContextMenu={(e) => {
                e.preventDefault()
                const name: string = prompt('Enter a new name')!
                changeName(name)
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user?.avatar}
            alt={user?.name}
        />
    )
}

export default Avatar;