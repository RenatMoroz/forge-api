import { RequestHandler } from 'express';
import { UserDocument } from '../database/models/user.js';
import { CreateHabit, UpdateHabit } from '../types/habit.js';
import * as habitServices from '../services/habitService.js';
import createHttpError from 'http-errors';

export const createHabit: RequestHandler = async (req, res, next) => {
  const body = req.body as CreateHabit;
  const user = req.user as UserDocument;
  if (user?._id) {
    body.userId = user._id.toString();
  }
  const item = await habitServices.createHabit(body);
  res.status(201).json(item);
};

export const getHabits: RequestHandler = async (req, res, next) => {
  const user = req.user as UserDocument;
  const query = req.query;
  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const habit = await habitServices.getHabits(query, user._id);
    res.status(200).json(habit);
  } catch (error) {
    next(error);
  }
};

export const getHabitID: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const user = req.user as UserDocument;

  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const habit = await habitServices.getHabitId(id, user._id);
    if (!habit) {
      return next(createHttpError(404, 'Habit not found'));
    }
    res.status(200).json(habit);
  } catch (error) {
    next(error);
  }
};

export const updateHabit: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const body = req.body as UpdateHabit;
  const user = req.user as UserDocument;
  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const updatehabit = await habitServices.updateHabit(id, user._id, body);
    if (!updatehabit) {
      return next(createHttpError(404, 'updatehabit not found'));
    }
    res.status(200).json(updatehabit);
  } catch (error) {
    next(error);
  }
};

export const deleteHabit: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const user = req.user as UserDocument;
  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const deleteHabit = await habitServices.deleteHabit(id, user._id);
    if (!deleteHabit) {
      return next(createHttpError(404, 'updatehabit not delete'));
    }
    res.status(200).json(deleteHabit);
  } catch (error) {
    next(error);
  }
};
