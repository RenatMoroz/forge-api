import { RequestHandler } from 'express';
import { CreateProgress, UpdateProgress } from '../types/progress.js';
import { UserDocument } from '../database/models/user.js';
import * as progressServices from '../services/progress.js';
import createHttpError from 'http-errors';

export const createProgress: RequestHandler = async (req, res, next) => {
  const body = req.body as CreateProgress;
  const user = req.user as UserDocument;
  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const item = await progressServices.createProgress(body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};
export const getProgress: RequestHandler = async (req, res, next) => {
  const user = req.user as UserDocument;
  const query = req.query;
  try {
    if (!user?._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const item = await progressServices.getProgress(query);
    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
};

export const getProgressId: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const user = req.user as UserDocument;
  try {
    if (!user._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const progress = await progressServices.getProgressId(id);
    if (!progress) {
      return next(createHttpError(404, 'Progress not found'));
    }
    res.status(200).json(progress);
  } catch (error) {
    next(error);
  }
};

export const updateProgress: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const body = req.body as UpdateProgress;
  const user = req.user as UserDocument;
  try {
    if (!user._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const updateProgress = await progressServices.updateProgress(id, body);
    if (!updateProgress) {
      return next(createHttpError(404, 'Progress not update'));
    }
    res.status(200).json(updateProgress);
  } catch (error) {
    next(error);
  }
};

export const deleteProgress: RequestHandler = async (req, res, next) => {
  const { id } = req.params;
  const user = req.user as UserDocument;
  try {
    if (!user._id) {
      return next(createHttpError(401, 'Unauthorized'));
    }
    const deleteProgress = await progressServices.deleteProgress(id);
    if (!deleteProgress) {
      return next(createHttpError(404, 'Progress not delete'));
    }
    res.status(200).json(deleteProgress);
  } catch (error) {
    next(error);
  }
};
