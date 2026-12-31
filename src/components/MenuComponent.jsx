import { Card, Breadcrumb } from 'react-bootstrap';
import { Link } from 'react-router';
import { asset } from '../shared/asset';

    function RenderMenuItem ({dish}) {
        return (
            <Card>
                <Link to={`/menu/${dish.id}`} >
                    <Card.Img width="100%" src={asset(dish.image)} alt={dish.name} />
                    <Card.ImgOverlay>
                        <Card.Title>{dish.name}</Card.Title>
                    </Card.ImgOverlay>
                </Link>
            </Card>
        );
    }

const Menu = (props) => {
    const menu = props.dishes.map((dish) => {
        return (
            <div key={dish.id} className="col-12 col-md-5 m-1">
                <RenderMenuItem dish={dish} />
            </div>
        );
    });

    return (
        <div className="container">
            <div className="row">
                <Breadcrumb className="col-12">
                    <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/home' }}>Home</Breadcrumb.Item>
                    <Breadcrumb.Item active>Menu</Breadcrumb.Item>
                </Breadcrumb>
                <div className="col-12">
                    <h3>Menu</h3>
                    <hr />
                </div>                
            </div>
            <div className="row">
                {menu}
            </div>
        </div>
    );
}



export default Menu;