import { HydratedDocument, InferSchemaType, model, Schema } from 'mongoose';

const progressSchema = new Schema(
  {
    habitId: {
      type: Schema.Types.ObjectId,
      ref: 'habits',
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    value: {
      type: Number,
      required: true,
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { timestamps: true, versionKey: false },
);

export type Progress = InferSchemaType<typeof progressSchema>;
export type ProgressDocument = HydratedDocument<Progress>;
export const ProgressCollection = model<Progress>('progress', progressSchema);
