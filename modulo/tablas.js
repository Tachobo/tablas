export const generarTabla = (numero) => {
  const resultados = [];
  
  // Bucle para generar las líneas de la tabla (desde 1 hasta 10)
  for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;
    // Formatea la línea: "5 x 1 = 5"
    const linea = `${numero} x ${i} = ${resultado}`;
    resultados.push(linea);
  }
  
  return resultados; // Ahora retorna un array de cadenas de texto (líneas)
};