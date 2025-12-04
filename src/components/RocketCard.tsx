import type {Rocket} from "../Pages/Home.tsx"
import {Link} from "react-router";
import styled from "styled-components";

const Card = styled(Link)`
    width: calc((100% - 60px)/4);
    padding: 20px;
    box-sizing: border-box;
    border-radius: 18px;
    text-decoration: none;
    color:#222;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    transition: 0.5s;
    opacity: 0.5;
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.12);
        opacity: 1;
    }
`;

const Title = styled.h3`
    margin-bottom: 10px;
`

const Country = styled.div`
    font-size:14px;
    color:#777;
`

function RocketCard({data} : {data: Rocket}) {
    //Home.tsx 화면에서 실질적으로 Rocket의 정보를 보여주는 컴포넌트
    return <Card to = {`/rocket/&{data.id}`}>
        <Title>{data.name}</Title>
        <Country>{data.country}</Country>
    </Card>
}

export default RocketCard;