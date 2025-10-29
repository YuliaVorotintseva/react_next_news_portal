import { toast } from "react-toastify";

import { Alert } from "../ui/alerts/Alert";

export const showToast = (text: string, isSuccess: boolean) =>
  toast(<Alert text={text} isSuccess={isSuccess} />, { autoClose: false });
