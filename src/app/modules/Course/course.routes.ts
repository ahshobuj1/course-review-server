import { Router } from 'express';
import { courseController } from './course.controller';
import validationChecker from '../../middlewares/validationChecker';
import { courseValidations } from './course.validation';

const router = Router();

router.post(
  '/create-course',
  validationChecker(courseValidations.createCourseValidation),
  courseController.createCourse,
);

router.patch(
  '/:id',
  validationChecker(courseValidations.updateCourseValidation),
  courseController.updateCourse,
);

export const courseRoutes = router;
