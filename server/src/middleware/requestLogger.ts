import { Request, Response, NextFunction } from 'express';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();
  
  // Log request
  console.log(`${new Date().toISOString()} ${req.method} ${req.path} - ${req.ip}`);
  
  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const logLevel = res.statusCode >= 400 ? 'ERROR' : 'INFO';
    
    console.log(
      `${new Date().toISOString()} [${logLevel}] ${req.method} ${req.path} - ` +
      `${res.statusCode} - ${duration}ms - ${req.ip}`
    );
  });
  
  next();
};