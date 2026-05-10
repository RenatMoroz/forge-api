import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const habitSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'users',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    dailyGoal: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      required: true,
    },
    frequency: {
      type: String,
      enum: ['everyday', 'custom'],
      required: true,
    },
    days: {
      type: [String],
      default: [],
    },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export type Habit = InferSchemaType<typeof habitSchema>;
export type HabitDocument = HydratedDocument<Habit>;

export const HabitCollection = model<Habit>('habits', habitSchema);
