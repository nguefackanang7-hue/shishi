import { useState } from 'react';
import { updateProfile, changePassword } from '../api';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');

  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwMsg, setPwMsg] = useState('');
  const [pwError, setPwError] = useState('');

  const handleProfileChange = (e) => setProfileForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handlePwChange = (e) => setPwForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true); setProfileMsg(''); setProfileError('');
    try {
      await updateProfile(profileForm);
      await refreshUser();
      setProfileMsg('Profile updated successfully.');
    } catch (err) {
      setProfileError(err.message || 'Update failed.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) return setPwError('New passwords do not match.');
    if (pwForm.newPassword.length < 6) return setPwError('New password must be at least 6 characters.');
    setPwLoading(true); setPwMsg(''); setPwError('');
    try {
      await changePassword({ oldPassword: pwForm.oldPassword, newPassword: pwForm.newPassword });
      setPwMsg('Password changed successfully.');
      setPwForm({ oldPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwError(err.message || 'Password change failed.');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="profile-page container">
      <h1 className="page-title">Account Settings</h1>
      <p className="page-sub">@{user?.username} · {user?.email}</p>

      <div className="profile-grid">
        <section className="profile-section">
          <h2 className="section-h">Personal Information</h2>
          {profileMsg && <div className="alert alert-success">{profileMsg}</div>}
          {profileError && <div className="alert alert-error">{profileError}</div>}
          <form onSubmit={handleProfileSubmit} className="profile-form">
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input id="fullName" name="fullName" className="form-input" value={profileForm.fullName} onChange={handleProfileChange} placeholder="Jane Doe" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone Number</label>
              <input id="phone" name="phone" className="form-input" value={profileForm.phone} onChange={handleProfileChange} placeholder="+237 6XX XXX XXX" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="avatarUrl">Avatar URL</label>
              <input id="avatarUrl" name="avatarUrl" className="form-input" value={profileForm.avatarUrl} onChange={handleProfileChange} placeholder="https://example.com/avatar.jpg" />
            </div>
            {profileForm.avatarUrl && (
              <img src={profileForm.avatarUrl} alt="avatar preview" className="avatar-preview"
                onError={(e) => { e.target.style.display = 'none'; }} />
            )}
            <button type="submit" className="btn btn-primary" disabled={profileLoading}>
              {profileLoading ? 'Saving…' : 'Save Changes'}
            </button>
          </form>
        </section>

        <section className="profile-section">
          <h2 className="section-h">Change Password</h2>
          {pwMsg && <div className="alert alert-success">{pwMsg}</div>}
          {pwError && <div className="alert alert-error">{pwError}</div>}
          <form onSubmit={handlePwSubmit} className="profile-form">
            <div className="form-group">
              <label className="form-label" htmlFor="oldPassword">Current Password</label>
              <input id="oldPassword" name="oldPassword" type="password" className="form-input" required value={pwForm.oldPassword} onChange={handlePwChange} placeholder="••••••" autoComplete="current-password" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="newPassword">New Password</label>
              <input id="newPassword" name="newPassword" type="password" className="form-input" required minLength={6} value={pwForm.newPassword} onChange={handlePwChange} placeholder="Min. 6 characters" autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="confirm">Confirm New Password</label>
              <input id="confirm" name="confirm" type="password" className="form-input" required value={pwForm.confirm} onChange={handlePwChange} placeholder="Re-enter new password" autoComplete="new-password" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={pwLoading}>
              {pwLoading ? 'Updating…' : 'Update Password'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
