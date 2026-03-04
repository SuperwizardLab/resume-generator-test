export const pinkRedGradient = 'linear-gradient(to right, #ec008c, #fc6767)';

// helper for generating CSS variables gradient
export const variableGradient = (primaryVar = '--primary-color', secondaryVar = '--secondary-color') =>
  `linear-gradient(to right, var(${primaryVar}), var(${secondaryVar}))`;
