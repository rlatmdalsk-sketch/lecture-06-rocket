import {useEffect, useState} from "react";
import styled from "styled-components";

type Rocket = {
    id: string;
    name: string;
    description: string;
    active: boolean;
    cost_per_launch: number;
    country: string;
    flickr_images: string[];
}

const Header =styled.header`
    padding:40px 24px;
    background-color:#4f46e5;
    color:white;
    text-align: center;
`
const HeaderTitle = styled.h1`
    margin: 0;
    font-size: 32px;
    font-weight: bold;
`
const Wrapper = styled.div`
    padding:32px 24px;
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
                <div>

                </div>
            }
        </Wrapper>
    </>;
}

export default Home;