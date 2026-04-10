import { useState, useRef, type ChangeEvent } from 'react';
import { Camera } from 'lucide-react';
import { Button } from '../Button/Button';
import { updateUser } from '../../services/users.services';
import type { User, UpdateUserData } from '../../types/users';
import styles from './EditProfileModal.module.scss';
import defaultUserIcon from '../../assets/user-icon.svg';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { InputField } from '../InputField/InputField';

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onUpdate: () => void;
}

export const EditProfileModal = ({ user, onClose, onUpdate }: EditProfileModalProps) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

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
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updateUser(formData);
      onUpdate();
      window.dispatchEvent(new Event('profileUpdated'));
      onClose();
    } catch (err) {
      console.error('Update failed', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${styles.overlay} ${isMobile ? styles.mobile : ''}`} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Edit your profile</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.mainContent}>
            <div className={styles.avatarContainer}>
              <div className={styles.avatarWrapper}>
                <img
                  src={previewUrl || defaultUserIcon}
                  alt="Profile"
                  className={styles.avatarImg}
                />
                <button
                  type="button"
                  className={styles.cameraBtn}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera size={16} color="#555" />
                </button>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                hidden
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>

            <div className={styles.fieldsContainer}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>First name</label>
                  <InputField
                    name="first_name"
                    type="text"
                    placeholder="First name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label>Last name</label>
                  <InputField
                    name="last_name"
                    type="text"
                    placeholder="Last name"
                    value={formData.last_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label>Position</label>
                <InputField
                  name="jobTitle"
                  type="text"
                  placeholder="Position"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  required
                  disabled
                />
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label>Company</label>
                <InputField
                  name="company"
                  type="text"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  disabled
                />
              </div>
            </div>
          </div>

          <div className={styles.footer}>
            <Button
              text={isLoading ? 'Saving...' : 'Save changes'}
              variant="primary"
              type="submit"
              disabled={isLoading}
            />

            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
