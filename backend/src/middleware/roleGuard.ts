import { Response, NextFunction } from 'express';

export const requireAdmin = (req: any, res: Response, next: NextFunction) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    res.status(403).json({ message: "Access Denied: Administrative authority required!" });
  }
};
