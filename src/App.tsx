import {useState} from 'react'
import './App.css'
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import {ShmitterContext} from "./utils/context.ts";

function App() {
    const [user, setUser] = useState({
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster',
    })

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [stats, _setStats] = useState({
        followers: 42,
        following: 12,
    })

    const changeAvatar = (url: string) => {
        setUser({...user, avatar: url || user.avatar})
    }

    return (
        <div className={'app'}>
            <ShmitterContext value={{
                user, stats, changeAvatar
            }}>
                <Navigation/>
                <Body/>
            </ShmitterContext>
        </div>
    )
}

export default App
