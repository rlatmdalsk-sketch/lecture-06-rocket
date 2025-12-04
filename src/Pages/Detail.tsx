import {useEffect, useState} from "react";
import {useParams} from "react-router";

function Detail() {
    const [loading, setLoading] = useState(true);
    const [rocket, setRocket] = useState<Rocket | null>(null);
    const {id} = useParams();

    useEffect(() => {
        fetch("https://api.spacexdata.com/v4/rockets/${id}")
            .then(res => res.json())
            .then((data : Rocket) => {
                setRocket(data);
                setLoading(false);
            })
    }, []);

    if (loading) {
        return <div>Loading..</div>;
    }

    if(!rocket) {
        return <div>Not Found</div>;
    }
    return <>Detail</>;
}

export default Detail;