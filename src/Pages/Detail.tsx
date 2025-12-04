import {useEffect, useState} from "react";
import { Link, useParams } from "react-router";
import styled from "styled-components";

const Container = styled.div`
    padding: 40px 24px;
    box-sizing: border-box;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    max-width: 800px;
`

const BackBtn = styled(Link)`
    padding: 16px;
    border-radius: 8px;
    background: #eef2ff;
    color: #4f46e5;
    text-decoration: none;
    font-weight: bold;

    &:hover {
        background: #e0e7ff;
    }
`

const Card = styled.div`
    border-radius: 20px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
`

const Img = styled.img`
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
`;

const InfoBox = styled.div`
    padding: 24px;
    box-sizing: border-box;
`

function Detail() {
    const [loading, setLoading] = useState(true);
    const [rocket, setRocket] = useState<Rocket | null>(null);
    const {id} = useParams();

    useEffect(() => {
        fetch(`https://api.spacexdata.com/v4/rockets/${id}`)
            .then(res => res.json())
            .then((data: Rocket) => {
                setRocket(data);
                setLoading(false);
            })
    }, [id]);

    if (loading) {
        return <div>Loading..</div>;
    }

    if (!rocket) {
        return <div>Not Found</div>;
    }

    return <Container>
        <BackBtn to={"/"}>&larr;back to list</BackBtn>
        <Card>
            {rocket.flickr_images.length > 0 && (
                <Img src={rocket.flickr_images[0]} alt={rocket.name}/>
            )}
            <InfoBox>
                <h2>{rocket.name}</h2>
                <p>{rocket.description}</p>
                <p>Cst per launch : {rocket.cost_per_launch.toLocaleString()}</p>
                <p>Country : {rocket.country}</p>
            </InfoBox>
        </Card>
    </Container>;
}

export default Detail;