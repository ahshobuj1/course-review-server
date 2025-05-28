import { model, Schema } from 'mongoose';
import { TCourse, TTags } from './course.interface';

const tagsSchema = new Schema<TTags>(
  {
    name: { type: String, required: true },
    isDeleted: { type: Boolean, default: false },
  },
  {
    _id: false,
  },
);

const detailsSchema = new Schema({
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  description: { type: String },
});

const courseSchema = new Schema<TCourse>({
  title: { type: String, required: true, unique: true },
  instructor: { type: String, required: true },
  categoryId: { type: Schema.Types.ObjectId },
  price: { type: Number, required: true },
  tags: { type: [tagsSchema], default: [] },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  durationInWeeks: { type: Number },
  language: { type: String, required: true },
  provider: { type: String, required: true },
  details: {
    type: detailsSchema,
    required: true,
  },
});

export const CourseModel = model<TCourse>('Course', courseSchema);
