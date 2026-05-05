import React from "react";
import { useUsers } from "../hook/usersApi";
import UserCard from "../component/layout/userCard";

export default function HomePage() {
  const { users, loading } = useUsers();
  if (loading) return <p>Loading...</p>;

  return (
    <div className="home-page">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
