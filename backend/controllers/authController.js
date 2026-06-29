import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const JWT_SECRET = process.env.JWT_SECRET || 'CHANGE_ME_RANDOM_KEY_29DF7A91';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'CHANGE_ME_REFRESH_KEY_98AB12';

const generateTokens = (id) => {
  const accessToken = jwt.sign({ id }, JWT_SECRET, { expiresIn: '1d' });
  const refreshToken = jwt.sign({ id }, REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

export const registerUser = async (req, res) => {
  const { name, email, phone, password, roles } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }
    let finalRoles = ['buyer'];
    if (roles && Array.isArray(roles) && roles.length > 0) {
      finalRoles = roles.filter(role => ['buyer', 'farmer'].includes(role));
    }
    if (finalRoles.length === 0) {
      finalRoles = ['buyer'];
    }

    const user = await User.create({
      name,
      email,
      phone,
      password,
      roles: finalRoles,
    });

    const { accessToken, refreshToken } = generateTokens(user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      roles: user.roles,
      isVerifiedFarmer: user.isVerifiedFarmer,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const { accessToken, refreshToken } = generateTokens(user._id);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      roles: user.roles,
      isVerifiedFarmer: user.isVerifiedFarmer,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token is required' });
  }

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    const tokens = generateTokens(user._id);
    res.json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const requestVerification = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.verificationRequested = true;
    user.isVerifiedFarmer = true; 
    if (!user.roles.includes('farmer')) {
      user.roles.push('farmer');
    }
    await user.save();
    res.json({
      message: 'Verification request submitted and auto-approved for test ease!',
      roles: user.roles,
      isVerifiedFarmer: user.isVerifiedFarmer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleFarmerRole = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.roles.includes('farmer')) {
      // Remove farmer role
      user.roles = user.roles.filter(r => r !== 'farmer');
    } else {
      user.roles.push('farmer');
    }
    await user.save();
    res.json({
      message: 'Roles updated successfully',
      roles: user.roles
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const logoutUser = async (req, res) => {
  res.json({ message: 'Logged out successfully' });
};
