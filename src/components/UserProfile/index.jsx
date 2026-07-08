import { useEffect, useState } from "react";
import axios from "axios";

import styles from "./UserProfile.module.css";
const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = async () => {
    setIsLoading(true);

    try {
      const response = await axios.get("https://randomuser.me/api/0.8");
      setUser(response.data.results[0].user);
    } catch (error) {
      console.log("Помилка завантаження користувача:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await axios.get("https://randomuser.me/api/0.8");
        setUser(response.data.results[0].user);
      } catch (error) {
        console.log("Помилка завантаження користувача:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  if (isLoading || !user) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.loading}>Loading...</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <img
          className={styles.avatar}
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
        />

        <h1 className={styles.name}>
          {user.name.first} {user.name.last}
        </h1>

        <p className={styles.info}>Email: {user.email}</p>

        <p className={styles.info}>Phone: {user.phone}</p>

        <button className={styles.button} type="button" onClick={fetchUser}>
          Load New User
        </button>
      </div>
    </div>
  );
};

export default UserProfile;