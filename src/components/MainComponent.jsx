import { useSelector } from 'react-redux';
import { Routes, Route, Navigate, useParams } from 'react-router';
import Home from './HomeComponent';
import About from './AboutComponent';
import Menu from './MenuComponent';
import Contact from './ContactComponent';
import DishDetail from './DishDetailComponent';
import Header from './HeaderComponent';
import Footer from './FooterComponent';

function DishWithId() {
  const { dishId } = useParams();
  const id = Number(dishId);
  const dish = useSelector((state) => state.dishes.find((d) => d.id === id));
  const comments = useSelector((state) => state.comments);

  if (!dish) return <Navigate to="/menu" replace />;

  return <DishDetail key={dish.id} dish={dish} comments={comments.filter((c) => c.dishId === id)} />;
}

function Main() {
  const { dishes, promotions, leaders } = useSelector((state) => state);

  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/home"
          element={
            <Home
              dish={dishes.find((dish) => dish.featured)}
              promotion={promotions.find((promo) => promo.featured)}
              leader={leaders.find((leader) => leader.featured)}
            />
          }
        />
        <Route path="/aboutus" element={<About leaders={leaders} />} />
        <Route path="/menu" element={<Menu dishes={dishes} />} />
        <Route path="/menu/:dishId" element={<DishWithId />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default Main;
