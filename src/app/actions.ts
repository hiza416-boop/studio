"use server";

import { z } from 'zod';

const createContactSchema = (t: any) => z.object({
  name: z.string().min(2, { message: t.nameRequired }),
  phone: z.string().min(9, { message: t.phoneRequired }),
  email: z.string().email({ message: t.emailInvalid }),
  serviceType: z.string().min(1, { message: t.serviceTypeRequired }),
  originDest: z.string().min(3, { message: t.originDestRequired }),
  message: z.string().min(10, { message: t.messageMinLength }),
});


export async function submitContactForm(prevState: any, formData: FormData) {
  const lang = formData.get('lang') || 'ca';
  // Lazy load the dictionary to avoid importing all languages on every request
  const dictionary = (await import(`@/lib/dictionaries/${lang}.json`)).default;
  const t = dictionary.contact.form.errors;

  const contactSchema = createContactSchema(t);

  try {
    const data = Object.fromEntries(formData.entries());
    const validatedFields = contactSchema.safeParse(data);

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: dictionary.contact.form.validationError,
      };
    }

    console.log('Form data submitted:');
    console.log(validatedFields.data);

    // Here you would typically send an email, save to a database, etc.
    
    return { success: true, message: dictionary.contact.form.successMessage };
  } catch (error) {
    console.error(error);
    return { success: false, message: dictionary.contact.form.errorMessage };
  }
}