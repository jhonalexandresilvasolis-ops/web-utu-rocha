function muestraOcultaElementos(id, boton) {

     const elementoDinamico = document.getElementById(id) /*Selecciono todos los elementos dinamicos (que se muestran y ocultan) a traves de su id y los llamo "elementoDinamico" para poder modificarla con js*/

     if (elementoDinamico.classList.contains("elemento-visible")){   /*Uso las estructuras de control "if" y "else" para que si el elemento contiene la clase elemento-visible la elimine y asi se oculte.Si no la tiene se le agrega para que se muestre */
         
         elementoDinamico.classList.remove("elemento-visible")

         elementoDinamico.setAttribute("inert", "")

         elementoDinamico.setAttribute("aria-hidden", "true") 
     } 
     else {
         elementoDinamico.classList.add("elemento-visible")

         elementoDinamico.removeAttribute("inert")

         elementoDinamico.setAttribute("aria-hidden", "false") 
     }

     if (boton.hasAttribute("aria-expanded")) {    /*Anido estructuras de control para el caso en el que el elemento contiene el atributo aria-expanded */

         const estaExpandido = boton.getAttribute("aria-expanded") === "true"   /*Selecciono el elemento que genero la función (el que fue presionado) con this (lo puse en el html) */

         if (estaExpandido) { /*Si el elemento esta expandido es decir su aria expanded es verdadero, lo cambia a falso */
             boton.setAttribute("aria-expanded", "false")
         } 
         else {
             boton.setAttribute("aria-expanded", "true")   /*De lo contrario si el elemento esta cerrado, es decir tiene aria expanded falso, lo cambia a verdadero */
         }
     }
 }