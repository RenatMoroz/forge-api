import { Types } from 'mongoose';
import { ProgressCollection } from '../database/models/progress.js';
import {
  CreateProgress,
  GetProgressParams,
  UpdateProgress,
} from '../types/progress.js';

export const createProgress = async (body: CreateProgress) => {
  const item = await ProgressCollection.create(body);
  return item;
};

export const getProgress = async (params: GetProgressParams = {}) => {
  const query: Record<string, unknown> = {};

  if (params.habitId) {
    query.habitId = params.habitId;
  }
  if (params.date) {
    query.date = params.date;
  }
  if (params.isCompleted !== undefined) {
    query.isCompleted = params.isCompleted;
  }

  const item = await ProgressCollection.find(query);
  return item;
};

export const getProgressId = async (id: string) => {
  const progress = await ProgressCollection.findOne({ _id: id });
  return progress;
};

export const updateProgress = async (id: string, body: UpdateProgress) => {
  return ProgressCollection.findOneAndUpdate(
    {
      _id: id,
    },
    body,
    {
      new: true,
    },
  );
};

export const deleteProgress = async (id: string) => {
  const deleteProgress = await ProgressCollection.findOneAndDelete({ _id: id });
  return deleteProgress;
};
