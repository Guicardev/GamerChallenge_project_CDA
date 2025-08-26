import type { User } from "../../../utils/@types/@types"
import "./LeaderboardListItem.scss"


interface ItemProps {
    user : User;
    ranking : number
}

export default function LeaderboardListItem({ ranking , user}:ItemProps) {
    

    return (
        <li className="list-item">
            <h3 className="list-item__name "><span>{ranking}</span><p>{user.pseudo}</p></h3>
        </li>
    )
}