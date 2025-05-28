import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { courseService } from './course.service';

const createCourse = catchAsync(async (req, res) => {
  const result = await courseService.createCourse(req.body);

  sendResponse(res, { message: 'Course is created successfully', result });
});

const updateCourse = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await courseService.updateCourse(id, req.body);

  sendResponse(res, { message: 'Course is updated successfully', result });
});

export const courseController = { createCourse, updateCourse };
