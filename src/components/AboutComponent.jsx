import { Breadcrumb, Card } from 'react-bootstrap';
import { Link } from 'react-router';
import { asset } from '../shared/asset';

function RenderLeader({ leader }) {
  return (
    <div className="row p-4">
    <div className="col-sm-3 p-4">
      <img className="img-fluid" src={asset(leader.image)} alt={leader.name} />
      </div>
      <div className="col-sm-9">
        <h5 className="my-4">{leader.name}</h5>
      <h6 className="my-4 text-body-secondary">{leader.designation}</h6>
      <p>{leader.description}</p>
      </div>
      </div>
  );
}

function About(props) {
  const leaders = props?.leaders?.map((leader) => {
    return <RenderLeader key={leader.id} leader={leader} />;
  });

  return (
    <div className="container">
      <div className="row">
        <Breadcrumb className="col-12">
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/home' }}>
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item active>About Us</Breadcrumb.Item>
        </Breadcrumb>
        <div className="col-12">
          <h3>About Us</h3>
          <hr />
        </div>
      </div>
      <div className="row row-content">
        <div className="col-12 col-md-6">
          <h2>Our History</h2>
          <p>
            Started in 2010, Ristorante con Fusion quickly established itself as
            a culinary icon par excellence in Hong Kong. With its unique brand
            of world fusion cuisine that can be found nowhere else, it enjoys
            patronage from the A-list clientele in Hong Kong. Featuring four of
            the best three-star Michelin chefs in the world, you never know what
            will arrive on your plate the next time you visit us.
          </p>
          <p>
            The restaurant traces its humble beginnings to{" "}
            <em>The Frying Pan</em>, a successful chain started by our CEO, Mr.
            Peter Pan, that featured for the first time the world's best
            cuisines in a pan.
          </p>
        </div>
        <div className="col-12 col-md-5">
          <Card>
            <Card.Header className="bg-primary text-white">
              Facts At a Glance
            </Card.Header>
            <Card.Body>
              <dl className="row p-1">
                <dt className="col-6">Started</dt>
                <dd className="col-6">3 Feb. 2013</dd>
                <dt className="col-6">Major Stake Holder</dt>
                <dd className="col-6">HK Fine Foods Inc.</dd>
                <dt className="col-6">Last Year's Turnover</dt>
                <dd className="col-6">$1,250,375</dd>
                <dt className="col-6">Employees</dt>
                <dd className="col-6">40</dd>
              </dl>
            </Card.Body>
          </Card>
        </div>
        <div className="col-12">
          <Card>
            <Card.Body className="bg-light">
              <blockquote className="blockquote">
                <p>
                  You better cut the pizza in four pieces because I'm not hungry
                  enough to eat six.
                </p>
                <footer className="blockquote-footer">
                  Yogi Berra,
                  <cite title="Source Title">
                    The Wit and Wisdom of Yogi Berra, P. Pepe, Diversion Books,
                    2014
                  </cite>
                </footer>
              </blockquote>
            </Card.Body>
          </Card>
        </div>
      </div>
      <div className="row row-content">
        <div className="col-12">
          <h2>Corporate Leadership</h2>
        </div>
        <div className="col-12">
          {leaders}
        </div>
      </div>
    </div>
  );
}

export default About;
