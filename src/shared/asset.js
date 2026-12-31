// Antepone la ruta base del despliegue a los archivos de public/
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '');
