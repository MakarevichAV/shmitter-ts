import {useState} from 'react'
import './App.css'
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import {ShmitterContext} from "./utils/context.ts";
import type {Stats} from "./utils/types";

function App() {
    const [user, setUser] = useState({
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster',
    })

    const [stats, setStats] = useState({
        followers: 0,
        following: 0,
    })

    const changeAvatar = (url: string) => {
        // setUser({...user, avatar: url || user.avatar})
        setUser(prevUser =>  ({...prevUser, avatar: url || prevUser.avatar}))
    }

    const changeName = (name: string) => {
        setUser({...user,  name: name || user.name})
    }

    const increaseParam = (param: keyof Stats) => {
        setStats({...stats,  [param]: stats[param] + 1 })
    }

    const decreaseParam = (param: keyof Stats) => {
        setStats({...stats,  [param]: stats[param] - 1 < 0 ? 0 : stats[param] - 1})
    }

    return (
        <div className={'app'}>
            <ShmitterContext value={{
                user, stats, changeAvatar, changeName, increaseParam, decreaseParam
            }}>
                <Navigation/>
                <Body/>
            </ShmitterContext>
        </div>
    )
}

export default App
