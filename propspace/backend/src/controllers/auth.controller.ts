import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
    static async register(req: Request, res: Response) {
        try {
            const { username, email, password } = req.body;
            const result = await AuthService.register(username, email, password);
            return res.status(201).json(result);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Registration failed' });
        }
    }

    static async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await AuthService.login(email, password);
            return res.status(200).json(result);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Login failed' });
        }
    }
}
