import { PortafolioService, Proyecto, SuperProyecto } from "./portafolioService.js";

const formulario = document.getElementById('formProyecto');
formulario.addEventListener('submit', createProyecto);

const nombre = document.getElementById("name");
const description = document.getElementById("description");
const tecnologies = document.getElementById("tecnologies");
const contributors = document.getElementById("contributors");
const repository = document.getElementById("repository");
const template = document.getElementsByClassName("projects__container");
const container = document.querySelector(".projects__container");
const divBase = document.querySelector(".project");



const portafolio = new PortafolioService();

function createProyecto(event) {
    event.preventDefault();

    const proyecto = new Proyecto(
        nombre.value,
        description.value,
        tecnologies.value,
        contributors.value,
        repository.value
    );

    portafolio.guardarProyecto(proyecto);
    console.log(portafolio.getProyectos());

    cloneDiv(proyecto);

    
    formulario.reset();
}

function cloneDiv(proyecto) {
    const nuevoDiv = divBase.cloneNode(true);
    nuevoDiv.id = "";

   
    nuevoDiv.querySelector("#NombreProyecto").textContent = proyecto.nombre;
    nuevoDiv.querySelector("#Description").textContent = proyecto.descripcion;
    nuevoDiv.querySelector("#Tecnologias").textContent = proyecto.tecnologias;
    nuevoDiv.querySelector("#Colaborador").textContent = proyecto.coolaboradores;
    nuevoDiv.querySelector("#repositorio").textContent = proyecto.repositorio;

    const btnEliminar = nuevoDiv.querySelector(".btn_eliminar");
    const btnEditar = nuevoDiv.querySelector(".btn_editar");

    
    btnEliminar.addEventListener("click", () => {
        container.removeChild(nuevoDiv);
    });

    
    btnEditar.addEventListener("click", function () {
        if (btnEditar.textContent === "Modificar") {
           
            nombre.value = nuevoDiv.querySelector("#NombreProyecto").textContent;
            description.value = nuevoDiv.querySelector("#Description").textContent;
            tecnologies.value = nuevoDiv.querySelector("#Tecnologias").textContent;
            contributors.value = nuevoDiv.querySelector("#Colaborador").textContent;
            repository.value = nuevoDiv.querySelector("#repositorio").textContent;

            btnEditar.textContent = "Guardar cambios";
        } else {
            
            nuevoDiv.querySelector("#NombreProyecto").textContent = nombre.value;
            nuevoDiv.querySelector("#Description").textContent = description.value;
            nuevoDiv.querySelector("#Tecnologias").textContent = tecnologies.value;
            nuevoDiv.querySelector("#Colaborador").textContent = contributors.value;
            nuevoDiv.querySelector("#repositorio").textContent = repository.value;

            
            formulario.reset();
            btnEditar.textContent = "Modificar";
        }
    });

    container.appendChild(nuevoDiv);
}

