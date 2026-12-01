import * as yup from 'yup';

export const contactSchema = yup
  .object({
    name: yup.string().required('Enter your name'),
    email: yup.string().email('Invalid email'),
    subject: yup.string().required('Enter a subject'),
    message: yup.string().required('Enter your message'),
  })
  .required();
export type ContactFormData = yup.InferType<typeof contactSchema>;
