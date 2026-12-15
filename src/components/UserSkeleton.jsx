// Show the dashboard shape while the saved profile is loading.
export default function UserSkeleton() {
  return (
    <main className="dashboard-page">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="skeleton skeleton-logo" />
          <div className="skeleton skeleton-button" />
        </div>
      </header>
      <section
        className="dashboard-main"
        aria-label="Loading profile"
        aria-busy="true"
      >
        <div className="skeleton skeleton-title" />
        <div className="profile-card">
          <div className="skeleton-profile">
            <div className="skeleton skeleton-avatar" />
            <div className="skeleton-lines">
              <div className="skeleton skeleton-name" />
              <div className="skeleton skeleton-line" />
            </div>
          </div>
          <div className="card-divider" />
          <div className="skeleton-details">
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
          </div>
        </div>
        <p className="loading-caption">Loading your profile…</p>
      </section>
    </main>
  );
}
