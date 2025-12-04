import Avatar from "./Avatar.tsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";

const Stats = () => {
    const {user, stats, increaseParam, decreaseParam} = useContext(ShmitterContext)!

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar size={''}/>
                {user.name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => increaseParam('followers')}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        decreaseParam('followers')
                    }}
                >
                    Followers: {stats.followers}
                </div>
                <div
                    onClick={() => increaseParam('following')}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        decreaseParam('following')
                    }}
                >
                    Following: {stats.following}
                </div>
            </div>
        </div>
    )
}

export default Stats;