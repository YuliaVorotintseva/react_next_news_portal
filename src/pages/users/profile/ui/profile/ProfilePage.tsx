"use client";

import { useState } from "react";

import { ProfileForm } from "@/features/users/ui/ProfileForm";
import { UpdatePasswordForm } from "@/features/users/ui/UpdatePasswordForm";

const ProfilePage = () => {
  const [isUpdatePassword, setIsUpdatePassword] = useState(false);

  return isUpdatePassword ? (
    <UpdatePasswordForm />
  ) : (
    <ProfileForm
      onClick={() => setIsUpdatePassword((prevState) => !prevState)}
    />
  );
};

export default ProfilePage;
