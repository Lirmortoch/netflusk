export default function ProfileAvatar({hasAvatar, avatar, username}) {
  const avatarClass = `profile-tools__avatar ${hasAvatar ? 'image-avatar' : 'username-avatar'}`;

  return (
    <div className={avatarClass}>
      { hasAvatar 
        ? <img 
              src={`https://media.themoviedb.org/t/p/w180_and_h180_face${avatar.tmdb.avatar_path}`}
              fetchPriority="high"
              loading="eager"
              onDragStart={(e) => e.preventDefault()}
            /> 
            
        : `${username.slice(0,1)}` }
    </div>
  );
}