import { Types } from 'mongoose';
import { HabitCollection } from '../database/models/habit.js';
import { CreateHabit, GetHabitParams, UpdateHabit } from '../types/habit.js';

export const createHabit = async (body: CreateHabit) => {
  const item = await HabitCollection.create(body);
  return item;
};

export const getHabits = async (
  params: GetHabitParams = {},
  _id: Types.ObjectId,
) => {
  const query: GetHabitParams = {
    userId: _id.toString(),
  };
  if (params.title) {
    query.title = params.title;
  }
  if (params.frequency) {
    query.frequency = params.frequency;
  }
  const item = await HabitCollection.find(query);
  return item;
};

export const getHabitId = async (id: string, userId: Types.ObjectId) => {
  const habit = await HabitCollection.findOne({
    _id: id,
    userId: userId.toString(),
  });
  return habit;
};

export const updateHabit = async (
  id: string,
  userId: Types.ObjectId,
  body: UpdateHabit,
) => {
  return HabitCollection.findOneAndUpdate({ _id: id, userId }, body, {
    new: true,
  });
};

export const deleteHabit = async (id: string, userId: Types.ObjectId) => {
  const deleteHabit = await HabitCollection.findOneAndDelete({
    _id: id,
    userId: userId.toString(),
  });
  return deleteHabit;
};
