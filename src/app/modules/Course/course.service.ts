import httpStatus from 'http-status';
import { TCourse } from './course.interface';
import { CourseModel } from './course.model';
import { calculateDurationInWeeks } from './course.utils';
import { AppError } from '../../errors/AppError';

const createCourse = async (payload: TCourse) => {
  // This represents the course's overall duration in weeks
  payload.durationInWeeks = calculateDurationInWeeks(
    payload.startDate,
    payload.endDate,
  );

  const result = await CourseModel.create(payload);
  return result;
};

const updateCourse = async (id: string, payload: Partial<TCourse>) => {
  const { tags, details, ...remainingPrimitiveData } = payload;

  console.log(
    ['tags: ', tags],
    ['details :', details],
    [remainingPrimitiveData],
  );

  const modifiedUpdatedCourseData: Record<string, unknown> = {
    ...remainingPrimitiveData,
  };

  if (details && Object.keys(details).length) {
    for (const [key, value] of Object.entries(details)) {
      modifiedUpdatedCourseData[`details.${key}`] = value;
    }
  }

  const updatedBasicCourse = await CourseModel.findByIdAndUpdate(
    id,
    modifiedUpdatedCourseData,
  );

  if (!updatedBasicCourse) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Failed to update course');
  }

  if (tags && tags.length > 0) {
    const tagsToDelete = tags
      .filter((tag) => tag.name && tag.isDeleted)
      .map((tag) => tag.name);

    await CourseModel.findByIdAndUpdate(id, {
      $pull: { tags: { name: { $in: tagsToDelete } } },
    });

    const tagsToAdd = tags.filter((tag) => tag.name && !tag.isDeleted);

    await CourseModel.findByIdAndUpdate(id, {
      $addToSet: { tags: { $each: tagsToAdd } },
    });
  }

  const result = await CourseModel.findById(id);

  return result;
};

export const courseService = { createCourse, updateCourse };
