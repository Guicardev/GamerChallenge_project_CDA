import { useEffect, useState } from "react"
import type { User, Participation } from "../../../utils/@types/@types"
import api from "../../../utils/api";


interface ParticipationItemListProps {
    participation: Participation ,
}



export default function ParticipationItemList({ participation} : ParticipationItemListProps ) {
    const [user , setUser ] = useState<User>();

    useEffect( ()=> {
        const fetchUser = async () => {
            const userData = await api.get(`/api/user/${participation.id_user}`)
            setUser(userData.data)
        }
        fetchUser()
    },[participation])

    return (
        <li>
            <h4>{user?.pseudo}</h4>
            <p>{participation.time_realise}</p>
            <p>{participation.video}</p>
            <p>Votes : {participation.score}</p>
        </li>
    )
}