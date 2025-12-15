import Avatar from "./Avatar.tsx";
import {useSelector} from "react-redux";
import {useDispatch} from "react-redux";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import {decreaseParam, increaseParam} from "../actions/profileActions.js";


const Stats = () => {
    // const {user, stats, increaseParam, decreaseParam} = useContext(ShmitterContext)!
   
    const dispatch = useDispatch();
    // const avatar = useSelector(state => state.avatar);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const name = useSelector(state => state.name);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const followers = useSelector(state => state.followers);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const following = useSelector(state => state.following);
    return (
        <div className={'user-stats'}>
            <div>
                <Avatar size={''}/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(increaseParam('followers'))}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        dispatch(decreaseParam('followers'))
                    }}
                >
                    Followers: {followers}
                </div>
                <div
                    onClick={() => dispatch(increaseParam('following'))}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        dispatch(decreaseParam('following'))
                    }}
                >
                    Following: {following}
                </div>
            </div>
        </div>
    )
}

export default Stats;