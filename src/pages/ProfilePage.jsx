import { useAuth } from '../context/AuthContext'

function ProfilePage() {
  const { user } = useAuth()

  if (!user) {
    return <p>Завантаження профілю...</p>
  }

  return (
    <section className="profile-page">
      <h1>Мій профіль</h1>

      <div className="profile-card">
        <img src={user.image} alt={user.firstName} />

        <h2>{user.firstName} {user.lastName}</h2>

        <div>
          <p><strong>Ім'я користувача:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Стать:</strong> {user.gender}</p>
        </div>
      </div>
    </section>
  )
}

export default ProfilePage