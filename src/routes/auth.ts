import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User'; // Adjust path as needed


const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  // TODO: Implement authentication register

  try {
    const { email, password, role, companyName, contactInfo } = req.body;
    
    // Validate input
    if (!email || !password || !role) {
      return res.status(400).json({
        error: 'Email, password och role is requiered'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: 'A User with the entered email already exists'
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new User
    const newUser = new User ({
      email,
      password: hashedPassword,
      role,
      companyName,
      contactInfo
    });

    await newUser.save();
    
    // Create JWT token
    const token = jwt.sign(
       {
        userId: newUser._id,
        email: newUser.email,
        role: newUser.role
       },
       process.env.JWT_SECRET!,
       { expiresIn: '24h'}
    );

    res.status(201).json({
      message: 'User created',
      token,
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
        companyName: newUser.companyName
      }
    });
  
  } catch (error) {
    console.error('Registration error', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  // TODO: Implement registration logic
  try {
    const { email, password } = req.body;

    if (!email || !password ) {
      return res.status(400).json({
        error: 'Email and password is requiered'
      });
    }
    
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: 'No user with entered email'
      });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json ({
        error: 'Wrong password'
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role
      }, 
      process.env.JWT_SECRET!,
      { expiresIn: '24h'}
    );

    res.json({
      message: 'Login successfull',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error at login time'});
  }

});

// Interface for authenticated requests
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

// Middleware in order to verify JWT token
export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token needed.' });
  }

  jwt.verify(token, process.env.JWT_SECRET!, (err: any, decoded: any) => {
    if (err) {
      return res.status(403).json({ error: 'Ogiltig token' });
    }
    
    req.user = decoded;
    next();
  });
}

// GET /api/auth/me
router.get('/me', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User was not found'});
    }

    res.json({
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        companyName: user.companyName,
        contactInfo: user.contactInfo,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }

});

export default router;