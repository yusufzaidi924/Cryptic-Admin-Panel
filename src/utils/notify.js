import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default class Notify {
  static success(message) {
    toast.success(message, {
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored"
    });
  }

  static error(message) {
    toast.error(message, {
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored"
    });
  }

  static info(message) {
    toast.info(message, {
      closeOnClick: true,
      pauseOnHover: true,
      theme: "colored"
    });
  }

  static warning(message) {
    toast.warning(message);
  }
}
