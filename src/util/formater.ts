interface formatPriceWithCurrencyProps {
  simbol?: string;
  value?: number;
  setCurrencyOnRight?: boolean;
}

export const _formatarPrecoComMoeda = ({ value, simbol, setCurrencyOnRight }: formatPriceWithCurrencyProps) => {
  if (value) {
    return setCurrencyOnRight ? `${value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,")} ${simbol || "AOA"}` : `${simbol || "AOA"} ${value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,")}`;
  } else {
    return setCurrencyOnRight ? `0.00 ${simbol || "AOA"}` : `${simbol || "AOA"} 0.00`;
  }
};
