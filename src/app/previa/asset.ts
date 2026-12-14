// Public files need the same subpath as Next's chunks on project Pages.
export const asset = (file: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/previa/' + file;
