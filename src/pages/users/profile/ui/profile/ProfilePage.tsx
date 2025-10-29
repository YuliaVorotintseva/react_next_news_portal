"use client";

import { useState } from "react";

import ProfileForm from "@/features/users/profile";
import UpdatePasswordForm from "@/features/users/update-password";

const ProfilePage = () => {
  const [isUpdatePassword, setIsUpdatePassword] = useState(false);

  const handleOnClick = () => setIsUpdatePassword((prevState) => !prevState);

  return isUpdatePassword ? (
    <UpdatePasswordForm onClick={handleOnClick} />
  ) : (
    <ProfileForm onClick={handleOnClick} />
  );
};

export default ProfilePage;
