import User from '../models/User';

export class UserService {
    static async getProfile(userId: string) {
        const user = await User.findById(userId).select('-password');
        if (!user) {
            throw new Error('User not found');
        }
        return user;
    }

    static async updateProfile(userId: string, data: { profileName?: string; phoneNumber?: string; avatarUrl?: string }) {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        if (data.profileName !== undefined) user.profileName = data.profileName;
        if (data.phoneNumber !== undefined) user.phoneNumber = data.phoneNumber;
        if (data.avatarUrl !== undefined) user.avatarUrl = data.avatarUrl;

        await user.save();
        return User.findById(userId).select('-password');
    }

    static async updatePassword(userId: string, oldPassword?: string, newPassword?: string) {
        if (!oldPassword || !newPassword) {
            throw new Error('Both old password and new password are required');
        }

        if (newPassword.length < 6) {
            throw new Error('New password must be at least 6 characters long');
        }

        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        const isMatch = await (user as any).comparePassword(oldPassword);
        if (!isMatch) {
            throw new Error('Old password verification failed');
        }

        user.password = newPassword;
        await user.save();
        return { message: 'Password updated successfully' };
    }
}
