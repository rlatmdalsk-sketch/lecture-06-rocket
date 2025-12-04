import type {Rocket} from "../Pages/Home.tsx"

function RocketCard({data} : {data: Rocket}) {
    //Home.tsx 화면에서 실질적으로 Rocket의 정보를 보여주는 컴포넌트
    return <>{data.name}</>
}

export default RocketCard;