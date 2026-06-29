import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const JWT_SECRET = process.env.JWT_SECRET || 'CHANGE_ME_RANDOM_KEY_29DF7A91';

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }
      next();
    } catch (error) {
      console.error('JWT Verification error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export const farmerOnly = (req, res, next) => {
  if (req.user && req.user.roles.includes('farmer')) {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Farmers only' });
  }
};

export const buyerOnly = (req, res, next) => {
  if (req.user && req.user.roles.includes('buyer')) {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Buyers only' });
  }
};
