import Card from "../ui/card";
import Button from "../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { handleSave } from "../../features/saveSlicer";

export default function UserCard({ user }) {
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.save.save.includes(user.id));

  const toggleSave = () => {
    dispatch(handleSave(user.id));
  };

  return (
    <Card title={user.name}>
      <p>Username:{user.username}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>

      <p>Address:</p>
      <p>
        {user.address.street}, {user.address.suite},<br />
        {user.address.city} - {user.address.zipcode}
      </p>

      <p>Company: {user.company.name}</p>
      <p><em>{user.company.catchPhrase}</em></p>
      <Button onClick={toggleSave} type={saved ? 'back' : 'next'}>
        {saved ? 'Saved' : 'Save'}
      </Button>
    </Card>
  );
}