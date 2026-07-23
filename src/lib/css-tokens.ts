type CssTokenName = `--${string}`;

/** Lê um token LDL em runtime depois que os estilos globais foram aplicados. */
export function readCssToken(tokenName: CssTokenName) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(tokenName)
    .trim();

  if (!value) {
    throw new Error(`Token LDL ausente: ${tokenName}`);
  }

  return value;
}

export function readCssNumberToken(tokenName: CssTokenName) {
  const value = Number(readCssToken(tokenName));

  if (!Number.isFinite(value)) {
    throw new Error(`Token LDL numérico inválido: ${tokenName}`);
  }

  return value;
}
