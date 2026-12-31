import { configureStore } from '@reduxjs/toolkit';
import { DISHES } from '../shared/dishes';
import { COMMENTS } from '../shared/comments';
import { PROMOTIONS } from '../shared/promotions';
import { LEADERS } from '../shared/leaders';

// Datos estáticos: cada porción del estado devuelve siempre su valor inicial
const fixed = (value) => (state = value) => state;

export const ConfigureStore = () =>
  configureStore({
    reducer: {
      dishes: fixed(DISHES),
      comments: fixed(COMMENTS),
      promotions: fixed(PROMOTIONS),
      leaders: fixed(LEADERS),
    },
  });
