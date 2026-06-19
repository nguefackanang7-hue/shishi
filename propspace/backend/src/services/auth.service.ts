import User from '../models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'propspace_super_secure_secret_key_123';

export class AuthService {
    static async register(username: string, email: string, password: string) {
        if (!username || !email || !password) {
            throw new Error('All fields (username, email, password) are required.');
        }

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            throw new Error('Email or username already exists.');
        }

        const user = new User({ username, email, password });
        await user.save();

        const token = jwt.sign(
            { id: user._id, email: user.email, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        return {
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileName: user.profileName,
                phoneNumber: user.phoneNumber,
                avatarUrl: user.avatarUrl
            }
        };
    }

    static async login(email: string, password: string) {
        if (!email || !password) {
            throw new Error('Email and password are required.');
        }

        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('Invalid email or password.');
        }

        const isMatch = await (user as any).comparePassword(password);
        if (!isMatch) {
            throw new Error('Invalid email or password.');
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        return {
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileName: user.profileName,
                phoneNumber: user.phoneNumber,
                avatarUrl: user.avatarUrl
            }
        };
    }
}
