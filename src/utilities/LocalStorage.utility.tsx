export const persistLocalStorage = <T,>(_key:string, value: T) => {
  localStorage.setItem("user", JSON.stringify({... value }));
  //aqui puedo escoger que datos guardar del usuario ya qu este puede tener datos sensibles
};

export const clearLocalStorage = (key: string) => {
  localStorage.removeItem(key);
}