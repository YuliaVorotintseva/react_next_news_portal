import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const profileFormSchema = z.object({
  username: z.string().min(1, "Это поле должно быть заполнено"),
});

export type ProfileFormData = z.infer<typeof profileFormSchema>;

export const ProfileFormResolver = zodResolver(profileFormSchema);

export const defaultProfileValues = {
  username: "",
};
