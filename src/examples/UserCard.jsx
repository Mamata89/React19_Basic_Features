import { UserInfo } from "./UserInfo";
export const UserCard = ({ ...rest }) => {
  return (
    <>
      <UserInfo {...rest} />
    </>
  );
};
