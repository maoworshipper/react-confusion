import { Card } from 'react-bootstrap';
import { asset } from '../shared/asset';

function RenderCard({item}) {

    return(
        <Card>
            <Card.Img variant="top" src={asset(item.image)} alt={item.name} />
            <Card.Body>
            <Card.Title>{item.name}</Card.Title>
            {item.designation ? <Card.Subtitle className="mb-2 text-body-secondary">{item.designation}</Card.Subtitle> : null }
            <Card.Text>{item.description}</Card.Text>
            </Card.Body>
        </Card>
    );

}

function Home(props) {
    return(
        <div className="container">
            <div className="row align-items-start">
                <div className="col-12 col-md m-1">
                    <RenderCard item={props.dish} />
                </div>
                <div className="col-12 col-md m-1">
                    <RenderCard item={props.promotion} />
                </div>
                <div className="col-12 col-md m-1">
                    <RenderCard item={props.leader} />
                </div>
            </div>
        </div>
    );
}

export default Home;