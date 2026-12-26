const FLAG_CODES = new Set<string>(["ae","at","au","be","bh","br","ca","ch","cn","de","dk","eg","es","eu","fi","fr","gb","hk","id","ie","in","it","jo","jp","kr","kw","mx","my","nl","no","nz","om","pl","pt","qa","sa","se","sg","th","tr","us","za"]);

export function getCountryFlag(value: string | null) {
  const code = value?.trim().toLowerCase();
  return code && FLAG_CODES.has(code)
    ? `/flags/${code}.svg`
    : null;
}
