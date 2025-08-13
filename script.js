// Clase para el Nodo del Árbol
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// Implementación de Conjuntos basado en Árbol Binario de Búsqueda
class TreeSet {
  constructor() {
    this.root = null;
    this.size = 0;
  }

  // Insertar un valor en el conjunto
  insert(value) {
    // Convertir a número si es posible
   if (isNaN(value)) { 
  const mensaje = document.getElementById("mensaje");mensaje.textContent = "⚠️ Solo se permiten números";
  setTimeout(() => {mensaje.textContent = ""; }, 3000);
  return false;
}
value = Number(value);
    
    // No permitir duplicados
    if (this.contains(value)) {
      const mensaje = document.getElementById("mensaje"); mensaje.textContent = "⚠️ El valor ingresado ya existe";
      setTimeout(() => {mensaje.textContent = ""; }, 3000);
      return false;
    }    
    //Insertar valor recursivamente en el arbol
    this.root = this._insertRecursive(this.root, value);
    this.size++;
    return true;
  }
  // Método privado para insertar recursivamente
  _insertRecursive(node, value) {
    if (node === null) return new Node(value);

    if (value < node.value) {
      node.left = this._insertRecursive(node.left, value);
    } else if (value > node.value) {
      node.right = this._insertRecursive(node.right, value);
    }

    return node;
  }

  // Verificar si un valor está en el conjunto
  contains(value) {
    return this._containsRecursive(this.root, value);
  }
 // Método privado para verificar recursivamente
  _containsRecursive(node, value) {
    if (node === null) return false;
    
    if (value === node.value) {return true;
    }else if (value < node.value) {
    return this._containsRecursive(node.left, value);  
    }else {
    return this._containsRecursive(node.right, value);
    }
    
  }

  // Convertir el conjunto a un array (recorrido en orden)
  toArray() {
    const result = [];
    this._inorderTraversal(this.root, result);
    return result;
  }
  // Método privado para el recorrido en orden IRD(Izquierda, Raíz, Derecha)
  _inorderTraversal(node, result) {
    if (node !== null) {
      this._inorderTraversal(node.left, result); // izquierda
      result.push(node.value);  // valor actual (Raiz)
      this._inorderTraversal(node.right, result); // derecha
    }
  }

  // Operación de unión de conjuntos (this ∪ otherSet)
  union(otherSet) {
    const result = new TreeSet();// nuevo conjunto para el resultado
    const addToResult = value => result.insert(value);
    
    this.toArray().forEach(addToResult);//Convierte this (treeSet1) a array y lo inserta en el resultado
    otherSet.toArray().forEach(addToResult);// Convierte otherSet (treeSet2) a array y lo inserta en el resultado
    //Ademas, se eliminan duplicados al insertar en el nuevo conjunto (el método insert ya se encarga de esto)
    
    return result;//El resultado es un nuevo conjunto que contiene la unión de ambos conjuntos
  }

  // Operación de intersección de conjuntos (this ∩ otherSet)
  intersection(otherSet) {
    const result = new TreeSet();// nuevo conjunto para el resultado
    // Se recorre el conjunto actual treeSet1 y se inserta en el resultado solo si está en el otro conjunto treeSet2
    this.toArray().forEach(value => {  if (otherSet.contains(value)) result.insert(value);  });

    return result;
  }

  // Operación de diferencia de conjuntos (this - otherSet)
  difference(otherSet) {
    const result = new TreeSet();// nuevo conjunto para el resultado
    // Se recorre el conjunto actual treeSet1 y se inserta en el resultado solo si NO está en el otro conjunto treeSet2
    // Esto significa que el resultado contendrá los elementos que están en treeSet1 pero no en treeSet2
    this.toArray().forEach(value => { if (!otherSet.contains(value)) result.insert(value); });
    return result;
  }

  // Verificar si el conjunto está vacío
  isEmpty() {
    return this.size === 0;
  }

  // Método para representar el conjunto como cadena
  toString() { if (this.isEmpty()) { return "∅";
    } else { const valores = this.toArray().join(", "); return "{" + valores + "}"; }
  }
}

// Variables globales
let tree1 = new TreeSet();
let tree2 = new TreeSet();
let resultTree = new TreeSet();
let activeTree = 1; // 1 o 2, para saber dónde insertar

// Función para actualizar la visualización de los árboles
function updateTreesDisplay() {
  updateTreeSVG(tree1, document.getElementById('tree1'));
  updateTreeSVG(tree2, document.getElementById('tree2'));
  document.getElementById('resultTree').innerHTML = formatSet(resultTree);
}

function formatSet(set) 
{
  return set.isEmpty() ? "Conjunto vacío" : "Conjuntos {" + set.toArray().join(", ") + "}";
}

/*Función para actualizar el SVG del árbol y visualizarlo graficamente */
//Se utiliza [S]Scalable V[Vector][G]raphics para dibujar el árbol binario de búsqueda
//Los vectors son cruciales para no perde la calidad de la imagen al escalar
//SVG no es no es una forma especial de HTML, sino un tipo especial de XML
// por eso se debe usar una forma especilar de crear los elementos no simplemente document.createElement("line")
// Requiere de un namespace especial
function updateTreeSVG(tree, container) {
  container.innerHTML = "";
  
  if (tree.isEmpty()) 
  {
  container.innerHTML = "<p>Árbol vacío</p>";
  return;
  }

  // Crear el contenedor para el SVG
  const svgContainer = document.createElement("div");
  svgContainer.classList.add("tree-svg-container");

  // Calculamos las dimensiones necesarias para el árbolCalculamos qué tan alto y ancho será el árbol
  const treeHeight = getTreeHeight(tree.root);    // Ej: 3 niveles
  const treeWidth = Math.pow(2, treeHeight) - 1; // Ej: 2³-1 = 7 posiciones
  
  // Creación del SVG con tamaño adaptable
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  //  Convertimos a píxeles
  const svgWidth = Math.max(500, treeWidth * 60); // Mínimo 500px, o 7*60=420px
  const svgHeight = treeHeight * 80; // 3*80 = 240px
  
  svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
  svg.setAttribute("width", "100%");// Se ajusta al contenedor
  svg.setAttribute("height", "100%"); // Mantiene proporciones
  
  svgContainer.appendChild(svg);
  container.appendChild(svgContainer);

  drawNode(tree.root, svgWidth / 2, 30, svg, svgWidth / 4);
}

// Función auxiliar para obtener la altura del árbol
function getTreeHeight(node) {
  if (node === null) return 0;
  return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
}
// Función recursiva para dibujar un nodo y sus conexiones
function drawNode(node, x, y, svg, spacing) {
  if (!node) return;// CASO BASE: Si no hay nodo, no dibujar nada

  // Dibuja conexiones primero para que queden detrás de los nodos
  if (node.left) {
    const leftX = x - spacing;// Izquierda: restamos espacio
    const leftY = y + 60;  // Abajo: sumamos 60px
    drawLine(x, y, leftX, leftY, svg); // Línea al hijo izquierdo
    drawNode(node.left, leftX, leftY, svg, spacing / 2);
  }

  if (node.right) {
    const rightX = x + spacing;// Derecha: sumamos espacio
    const rightY = y + 60;// Abajo: sumamos 60px
    drawLine(x, y, rightX, rightY, svg); // Línea al hijo derecho
    drawNode(node.right, rightX, rightY, svg, spacing / 2);
  }

  // Crear grupo para el nodo
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svg.appendChild(g);
  
  // Crear círculo para el nodo
  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
 circle.setAttribute("cx", x);                    // Centro X
 circle.setAttribute("cy", y);                    // Centro Y  
 circle.setAttribute("r", 20);                    // Radio = 20px
 circle.setAttribute("fill", "#4a90e2");          // Color azul
 circle.setAttribute("stroke", "#2c3e50");        // Borde oscuro
 circle.setAttribute("stroke-width", "2");
  g.appendChild(circle);
  
  // Agregar texto con el valor del nodo
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", x);                 // Posición X del texto
  text.setAttribute("y", y + 5);             // Posición Y (+5 para centrar)
  text.setAttribute("text-anchor", "middle");// Centrado horizontal
  text.setAttribute("font-size", "14px");    // Tamaño de fuente
  text.setAttribute("fill", "white");
  text.textContent = node.value;
  g.appendChild(text);
}

function drawLine(x1, y1, x2, y2, svg) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", x1);  // Punto inicial X
  line.setAttribute("y1", y1);  // Punto inicial Y  
  line.setAttribute("x2", x2);  // Punto final X
  line.setAttribute("y2", y2);  // Punto final Y
  line.setAttribute("stroke", "#333");      // Color de línea
  line.setAttribute("stroke-width", "2");   // Grosor de línea
  svg.appendChild(line);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  const elementInput = document.getElementById('elementInput');
  const insertBtn = document.getElementById('insertBtn');
  const tree1Cell = document.getElementById('tree1');
  const tree2Cell = document.getElementById('tree2');
  
  // Marcar el árbol 1 como activo inicialmente
  tree1Cell.classList.add('active-tree');
  
  // Cambiar entre árboles al hacer clic
  tree1Cell.addEventListener('click', () => {
    tree1Cell.classList.add('active-tree');
    tree2Cell.classList.remove('active-tree');
    activeTree = 1;
  });
  
  tree2Cell.addEventListener('click', () => {
    tree2Cell.classList.add('active-tree');
    tree1Cell.classList.remove('active-tree');
    activeTree = 2;
  });
  
  // Insertar elemento
  const insertElement = () => {
    const value = elementInput.value.trim();
    if (value) {
      (activeTree === 1 ? tree1 : tree2).insert(value);
      updateTreesDisplay();
      elementInput.value = '';
    }
  };
  
  insertBtn.addEventListener('click', insertElement);
  elementInput.addEventListener('keyup', event => {
    if (event.key === 'Enter') insertElement();
  });
  
  // Operaciones de conjunto
  document.getElementById('unionBtn').addEventListener('click', () => {
    resultTree = tree1.union(tree2);
    updateTreesDisplay();
  });
  
  document.getElementById('intersectionBtn').addEventListener('click', () => {
    resultTree = tree1.intersection(tree2);
    updateTreesDisplay();
  });
  
  document.getElementById('differenceBtn').addEventListener('click', () => {
    resultTree = tree1.difference(tree2);
    updateTreesDisplay();
  });
  // Inicializar la visualización
  updateTreesDisplay();
});