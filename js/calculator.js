function addSymbol(valor){
  document.getElementById("solution").value += valor;
}

function clearSolution(){
  document.getElementById("solution").value = ""
}

function calculate(){
let operation = document.getElementById("solution").value;  

  // -----------------------------
  // 1️⃣ Buscar posición del operador
  // -----------------------------
function searchSigne(){
let encontrado = false;
let pos;
for(let i = 0; i < operation.length && encontrado == false; i++){
  if (isNaN(operation[i]) == false && isNaN(operation[i+1]) == true){
  pos = i+1;
  encontrado = true;
    } 
  }
  return pos;
}
let simbol = searchSigne(operation)


  // -----------------------------
  // 2️⃣ Detectar símbolo
  // -----------------------------
function detectSimb(){
return operation[simbol];
}
simb = detectSimb()


  // -----------------------------
  // 3️⃣ Separar números y operador
  // -----------------------------
let num1 = parseInt(operation.slice(0, simbol));
let num2 = parseInt(operation.slice(simbol + 1));


  // -----------------------------
  // 4️⃣ Resolver operación
  // -----------------------------
function resolver(){
if(simb === "+"){
res = num1 + num2;
}
else if(simb === "-"){
res = num1 - num2;
}
else if(simb === "*"){
res = num1 * num2;
}
else if(simb === "/"){
  res = (num2 !== 0) ? num1 / num2 : "Error: división por 0";
} 
return res
}



  // -----------------------------
  // 5️⃣ Ejecutar resolución
  // -----------------------------
let res;
res = resolver();


  // -----------------------------
  // 6️⃣ Validar resultado
  // -----------------------------
if(isNaN(res) == true || res == Infinity){
res = "Error";
}


  // -----------------------------
  // 7️⃣ Mostrar resultado en pantalla
  // -----------------------------
document.getElementById("solution").value = res;
}

