import { PageWrapper } from "@app/components/PageWrapper";
import { toast } from "@app/redux/toastStore";
import { Button } from "@app/ui/Button";
import { ErrorMessage } from "@app/ui/ErrorMessage";
import { Input } from "@app/ui/Input";
import { useZodForm } from "@app/utils/forms/useZodForm";
import { validators } from "@app/utils/forms/validators";
import { z } from "zod";

import styles from "./FormPage.module.css";

const schema = z.object({
  email: validators.email(),
  password: validators.password(),
});

export const FormPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useZodForm(schema);

  const onSubmit = handleSubmit(() => {
    toast.info("Info", "This is an informational message");
    // toast.success("Success!", "Data saved");
    // toast.warning("Warning!", "This is a warning message");
    // toast.error("Error!", "Something went wrong");
    // toast.dismiss("");
    // toast.dismissAll();
  });

  return (
    <PageWrapper>
      <div className={styles.container}>
        <form onSubmit={onSubmit} className={styles.form}>
          <Input {...register("email")} placeholder="Email" error={errors.email?.message} />
          <Input type="password" {...register("password")} placeholder="Password" error={errors.password?.message} />
          {errors && <ErrorMessage>{"Form errors"}</ErrorMessage>}
          <Button type="submit">Submit</Button>
        </form>
      </div>
    </PageWrapper>
  );
};
