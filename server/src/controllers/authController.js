const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const connectDB = require('../config/db');
const ALLOWED_SIGNUP_ROLES = ['tourist', 'volunteer', 'hotel_partner'];

const createToken = (user) =>
  jwt.sign(
    
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

const signup = async (req, res) => {
  try {
    await connectDB();
    const { name, email, phone, password, role, consent } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    if (!consent) {
      return res.status(400).json({ message: 'User consent is required to sign up' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const safeRole = ALLOWED_SIGNUP_ROLES.includes(role) ? role : 'tourist';

    const user = await User.create({
      name,
      email,
      phone,
      passwordHash,
      role: safeRole,
      consent: true,
      consentAt: new Date()
    });

    const token = createToken(user);
    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        consent: user.consent,
        consentAt: user.consentAt
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Sign-up failed', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    await connectDB();
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = createToken(user);
    return res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

const getMe = async (req, res) => {
  try {
    await connectDB();
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch user', error: error.message });
  }
};

module.exports = { signup, login, getMe };
