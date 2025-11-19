"use server";

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: "El nom és obligatori." }),
  phone: z.string().min(9, { message: "El telèfon és obligatori." }),
  email: z.string().email({ message: "L'email no és vàlid." }),
  serviceType: z.string().min(1, { message: "Selecciona un tipus de servei." }),
  originDest: z.string().min(3, { message: "L'origen i destí són obligatoris." }),
  message: z.string().min(10, { message: "El missatge ha de tenir almenys 10 caràcters." }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const validatedFields = contactSchema.safeParse(data);

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Error de validació.',
      };
    }

    console.log('Form data submitted:');
    console.log(validatedFields.data);

    // Here you would typically send an email, save to a database, etc.
    
    return { success: true, message: "Missatge enviat correctament! Ens posarem en contacte aviat." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Error en enviar el formulari. Si us plau, intenta-ho de nou." };
  }
}
