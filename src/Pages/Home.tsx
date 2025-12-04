import {useEffect, useState} from "react";

type Rocket = {
    id: string;
    name: string;
    description: string;
    active: boolean;
    cost_per_launch: number;
    country: string;
    flickr_images: string[];
}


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
        <div>
            <h1>🚀 SpaceX Rocket Archive</h1>
        </div>
        <div>
            {loading ? <div>Loading...</div> :
                <div>

                </div>
            }
        </div>
    </>;
}

export default Home;