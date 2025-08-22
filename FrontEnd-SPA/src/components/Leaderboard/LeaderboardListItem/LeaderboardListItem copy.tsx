import "./LeaderboardListItem.scss"



interface Props {
    user:User;
    ranking:number
}

interface User {
  id: number;
  pseudo: string;
  score: number;
  rank?: number; 
}



export default function LeaderboardListItem({ ranking , user}:Props) {
    

    return (
        <li className="list-item">
            <h3 className="list-item__name "><span>{ranking}</span><p>{user.pseudo}</p></h3>
        </li>
    )
}