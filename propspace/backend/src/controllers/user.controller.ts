import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { UserService } from '../services/user.service';

export class UserController {
    static async getProfile(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const profile = await UserService.getProfile(userId);
            return res.status(200).json(profile);
        } catch (error: any) {
            return res.status(404).json({ error: error.message || 'Profile not found' });
        }
    }

    static async updateProfile(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const { profileName, phoneNumber, avatarUrl } = req.body;
            const updated = await UserService.updateProfile(userId, { profileName, phoneNumber, avatarUrl });
            return res.status(200).json(updated);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Profile update failed' });
        }
    }

    static async updatePassword(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const { oldPassword, newPassword } = req.body;
            const result = await UserService.updatePassword(userId, oldPassword, newPassword);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Password change failed' });
        }
    }
}
