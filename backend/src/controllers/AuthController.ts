import { Request, Response, NextFunction } from 'express';
import { UserRepository } from '../repositories/UserRepository';
import { authService } from '../services/AuthService';
import { logger } from '../utils/logger';
import { prisma } from '../config/db';

const userRepository = new UserRepository();

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password, name } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const existingUser = await userRepository.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: 'User with this email already exists' });
      }

      const passwordHash = await authService.hashPassword(password);
      // Promote first user to Admin automatically for easy admin panel testing
      const totalUsers = await prisma.user.count();
      const role = totalUsers === 0 ? 'ADMIN' : 'USER';

      const user = await userRepository.create({
        email,
        passwordHash,
        name: name || email.split('@')[0],
        role,
        isVerified: true,
      });

      logger.info(`User registered successfully: ${user.email} as ${user.role}`);

      const accessToken = authService.generateAccessToken(user.id, user.email, user.role);
      const refreshToken = authService.generateRefreshToken(user.id);
      await authService.createSession(user.id, refreshToken);

      return res.status(201).json({
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const user = await userRepository.findByEmail(email);
      if (!user || !user.passwordHash) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const isPasswordValid = await authService.comparePassword(password, user.passwordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const accessToken = authService.generateAccessToken(user.id, user.email, user.role);
      const refreshToken = authService.generateRefreshToken(user.id);
      await authService.createSession(user.id, refreshToken);

      logger.info(`User logged in: ${user.email}`);

      return res.json({
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token is required' });
      }

      const user = await authService.verifyRefreshToken(refreshToken);
      if (!user) {
        return res.status(401).json({ error: 'Invalid or expired refresh token' });
      }

      // Rotate token: invalidate old and issue new
      await authService.revokeSession(refreshToken);
      const newAccessToken = authService.generateAccessToken(user.id, user.email, user.role);
      const newRefreshToken = authService.generateRefreshToken(user.id);
      await authService.createSession(user.id, newRefreshToken);

      return res.json({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      if (refreshToken) {
        await authService.revokeSession(refreshToken);
      }
      return res.json({ success: true, message: 'Logged out successfully' });
    } catch (error) {
      next(error);
    }
  }
}
export const authController = new AuthController();
