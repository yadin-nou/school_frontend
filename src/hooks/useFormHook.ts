import { ChangeEvent, useEffect, useState } from "react";
import { formValidater } from "../uitls/validatePassword";

//"an object where every key is text and every value is text", like
type formValues = Record<string, string>;

/*A hook is a function whose name starts with use. This one is the thing your forms call.
<T extends FormValues> means "T is the type of your form, and it must be an object of text values".
 Each form passes in its own shape.
(initial: T) is the parameter, the starting values of the form (usually all empty text).
 */
const useFormHook = <T extends formValues>(initial: T) => {
  const [formData, setFormData] = useState<T>(initial);
  const [pwdErrors, setPwdErrors] = useState<string[]>([]);

  //only when password and confirmPassword have changed
  useEffect(() => {
    const pwdErrorLists = formValidater(
      formData.password ?? "", //use formData.password, but if it's missing, use "" instead
      formData.cpassword ?? "",
    );
    setPwdErrors(pwdErrorLists);
  }, [formData.password, formData.cpassword]);

  const handleOnChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return {
    formData,
    setFormData,
    pwdErrors,
    setPwdErrors,
    handleOnChange,
  };
};

export default useFormHook;
