import { Router } from 'express';
import { testRoutes } from '../modules/Test/test.routes';
import { courseRoutes } from '../modules/Course/course.routes';

const router = Router();

const modulesRoutes = [
  {
    path: '/courses',
    route: courseRoutes,
  },
  {
    path: '/test',
    route: testRoutes,
  },
];

modulesRoutes.forEach((data) => router.use(data.path, data.route));

export default router;
