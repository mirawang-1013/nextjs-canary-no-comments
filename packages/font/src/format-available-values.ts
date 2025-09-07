
export const formatAvailableValues = (values: string[]) =>
  values.map((val) => `\`${val}\``).join(', ')
