export const USerDetails = ({
  name,
  isOnline,
  hideOffline,
  isPremium,
  isNewUser,
  role,
}) => {
  let roleBadge = null;
  if (role === "admin") {
    roleBadge = <span>"Admin"</span>;
  } else if (role === "vip") {
    roleBadge = <span>"Vip"</span>;
  } else if (role === "moderator") {
    roleBadge = <span>"?Moderator"</span>;
  }
  return (
    <>
      <h3>
        {name} : {roleBadge}
      </h3>
      {isPremium && "isPremium"}
      {isNewUser && "isNewUSer"}
      <span>{isOnline ? "Online" : "Offline"}</span>
      <p>{isOnline ? "Available for chat" : "not availablke for char"}</p>
      {isOnline ? <button>Clcik me</button> : <small>Go back later</small>}
    </>
  );
};
