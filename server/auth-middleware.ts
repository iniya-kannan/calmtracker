import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from './google-auth';
import { storage } from './storage';
import { User } from "../shared/schema";

interface AuthenticatedRequest extends Request {
  user?: User; // Use the User type directly
}

export const authenticateEmailUser = async (
  req: Request, // Change req type to Request
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false, 
        message: 'No authorization token provided' 
      });
    }

    const token = authHeader.substring(7);
    
    try {
      const decoded = verifyJWT(token);
      
      if (!decoded || !decoded.email) {
        return res.status(401).json({ 
          success: false, 
          message: 'Invalid token format' 
        });
      }
      
      // Get user from database to ensure they still exist and are verified
      const user = await storage.getUserByEmail(decoded.email);
      
      if (!user) {
        return res.status(401).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      if (!user.emailVerified) {
        return res.status(401).json({ 
          success: false, 
          message: 'Email not verified' 
        });
      }

      // Attach user info to request
      (req as AuthenticatedRequest).user = user; // Cast req to AuthenticatedRequest and assign user

      next();
    } catch (jwtError) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid or expired token' 
      });
    }
  } catch (error) {
    console.error('Authentication middleware error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Authentication failed' 
    });
  }
};

export default authenticateEmailUser;