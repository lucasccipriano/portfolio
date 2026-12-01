/** Nome do cookie de acesso de um case protegido (compartilhado entre case-access.ts e o proxy). */
export const caseAccessCookie = (slug: string) => `case-access-${slug}`;
