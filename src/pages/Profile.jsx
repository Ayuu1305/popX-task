import styles from "./Profile.module.css";

const Profile = () => {
  return (
    <div className="page-wrapper">
      <div style={{ marginTop: "40px" }}>
        <h1>Account Settings</h1>
      </div>

      <div className={styles.profileSection}>
        {/* Avatar */}
        <div className={styles.avatarContainer}>
          <div className={styles.avatar}>
            <span className={styles.avatarText}>MD</span>
          </div>
        </div>

        {/* User Info */}
        <div className={styles.userInfo}>
          <h2 className={styles.userName}>Marry Doe</h2>
          <p className={styles.userEmail}>marry.doe@example.com</p>
        </div>

        {/* Dashed Separator */}
        <div className={styles.separator}></div>

        {/* Bio Section */}
        <div className={styles.bioSection}>
          <h3 className={styles.sectionTitle}>Bio</h3>
          <p className={styles.bioText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation.
          </p>
        </div>

        {/* Another Separator */}
        <div className={styles.separator}></div>

        {/* Additional Info */}
        <div className={styles.infoSection}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Company</span>
            <span className={styles.infoValue}>PopX Inc.</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Phone</span>
            <span className={styles.infoValue}>+1 234 567 890</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
