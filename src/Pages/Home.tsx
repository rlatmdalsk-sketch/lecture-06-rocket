import {useEffect, useState} from "react";
import styled from "styled-components";
import RocketCard from "../components/RocketCard.tsx";

type Rocket = {
    id: string;
    name: string;
    description: string;
    active: boolean;
    cost_per_launch: number;
    country: string;
    flickr_images: string[];
}

const Header = styled.header`
    padding: 40px 24px;
    background-color: #4f46e5;
    color: white;
    text-align: center;
`
const HeaderTitle = styled.h1`
    margin: 0;
    font-size: 32px;
    font-weight: bold;
`
const Wrapper = styled.div`
    padding: 32px 24px;
`

const FlexList = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    box-sizing: border-box;
`

function Home() {
    const [loading, setLoading] = useState(true);
    const [rockets, setRockets] = useState<Rocket[]>([]);

    useEffect(() => {
        fetch("https://api.spacexdata.com/v4/rockets")
            .then(res => res.json())
            .then((data: Rocket[]) => {
                setRockets(data);
                setLoading(false);
            })
    }, []);

    return <>
        <Header>
            <HeaderTitle>🚀 SpaceX Rocket Archive</HeaderTitle>
        </Header>
        <Wrapper>
            {loading ? <div>Loading...</div> :
                <FlexList>
                    {rockets.map((rocket,index) => {
                        return <RocketCard key={index} data={rocket}/>;
                    })}
                </FlexList>
            }
        </Wrapper>
    </>;
}

export default Home;