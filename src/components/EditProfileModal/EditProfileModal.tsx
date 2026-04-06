import { useState, useRef, type ChangeEvent } from 'react';
import { X } from 'lucide-react';
import { Button } from '../Button/Button';
import { updateUser } from '../../services/users.services';
import type { User, UpdateUserData } from '../../types/users';
import styles from './editProfileModal.module.scss';

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onUpdate: () => void; // За да рефрешнем данните в ProfileCard
}

export const EditProfileModal = ({ user, onClose, onUpdate }: EditProfileModalProps) => {
  const [formData, setFormData] = useState<UpdateUserData>({
    first_name: user.first_name,
    last_name: user.last_name,
    jobTitle: user.profile?.jobTitle || '',
    company: user.profile?.company || '',
  });

  const [previewUrl, setPreviewUrl] = useState<string | null>(user.profile?.avatar || null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, avatar: file });
      setPreviewUrl(URL.createObjectURL(file)); // Локално превю на снимката
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updateUser(formData);
      onUpdate(); // Рефрешваме ProfileCard
      onClose(); // Затваряме модала
    } catch (err) {
      console.error('Update failed', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Edit your profile</h2>
          <X className={styles.closeIcon} onClick={onClose} />
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.avatarSection}>
            <div className={styles.avatarWrapper} onClick={() => fileInputRef.current?.click()}>
              <img src={previewUrl || 'https://via.placeholder.com/80'} alt="Avatar" />
              <div className={styles.cameraBadge}>📸</div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>First name</label>
              <input name="first_name" value={formData.first_name} onChange={handleChange} />
            </div>
            <div className={styles.field}>
              <label>Last name</label>
              <input name="last_name" value={formData.last_name} onChange={handleChange} />
            </div>
          </div>

          <div className={styles.field}>
            <label>Position</label>
            <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Company</label>
            <input name="company" value={formData.company} onChange={handleChange} />
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <Button
              text={isLoading ? 'Saving...' : 'Save changes'}
              variant="primary"
              type="submit"
              disabled={isLoading}
            />
          </div>
        </form>
      </div>
    </div>
  );
};
