import { useEffect, useState } from "react";
import "./App.css";
import { UserApi } from "./entities/user/api/user.api";
import { UserService } from "./entities/user/service/user.service";
import type { UserEntity } from "./entities/user/model/user.types";

const userService = new UserService(new UserApi());

function App() {
  const [users, setUsers] = useState<UserEntity[]>([]);

  useEffect(() => {
    const call = async () => {
      try {
        const res = await userService.getUsers();
        setUsers(res.items);
      } catch {
        console.error("Error");
      }
    };

    call();
  }, []);

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <span>{user.fullname}</span>
        </div>
      ))}
    </div>
  );
}

export default App;
