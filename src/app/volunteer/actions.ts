"use server";

export type VolunteerFormState = {
  success: boolean;
  errors: Partial<Record<"name" | "email" | "interest" | "adult", string>>;
  message?: string;
};

export async function submitVolunteerForm(
  _prevState: VolunteerFormState,
  formData: FormData
): Promise<VolunteerFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const interest = String(formData.get("interest") || "").trim();
  const adult = String(formData.get("adult") || "").trim();

  const errors: VolunteerFormState["errors"] = {};

  if (!name) {
    errors.name = "Enter your name.";
  }

  if (!email) {
    errors.email = "Enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!interest) {
    errors.interest = "Let us know what you're interested in.";
  }

  if (adult !== "yes" && adult !== "no") {
    errors.adult = "Let us know if you're 18 or older.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  // Placeholder: no email/CRM backend is wired up yet. Before launch, replace
  // this with a real integration (e.g. a transactional email service or a
  // volunteer CRM webhook) so submissions actually reach the team.
  await new Promise((resolve) => setTimeout(resolve, 400));

  return { success: true, errors: {}, message: `Thanks, ${name}! We'll be in touch soon.` };
}
