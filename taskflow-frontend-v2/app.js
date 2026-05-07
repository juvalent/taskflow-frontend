const API = 'https://taskflow-4pmu.onrender.com/api/tasks';

const tasksContainer = document.getElementById('tasks');

const concluidasContainer =
document.getElementById('concluidas');

const form =
document.getElementById('taskForm');



form.addEventListener('submit', criarTask);



async function criarTask(event){

  event.preventDefault();

  const titulo =
  document.getElementById('titulo').value;

  const descricao =
  document.getElementById('descricao').value;

  await fetch(API, {

    method:'POST',

    headers:{
      'Content-Type':'application/json'
    },

    body: JSON.stringify({
      titulo,
      descricao
    })

  });

  form.reset();

  carregarTudo();

}



async function carregarTasks(){

  const response = await fetch(API);

  const tasks = await response.json();

  tasksContainer.innerHTML = '';



  tasks.forEach(task => {

    const div = document.createElement('div');

    div.classList.add('task');



    if(task.concluida){
      div.classList.add('completed');
    }



    div.innerHTML = `

      <h3>${task.titulo}</h3>

      <p>${task.descricao || ''}</p>

      <div class="actions">

        <button
          class="btn-details"
          onclick="buscarTask(${task.id})"
        >
          Ver detalhes
        </button>

        <button
          class="btn-edit"
          onclick="editarTask(${task.id})"
        >
          Editar
        </button>

        <button
          class="btn-complete"
          onclick="concluirTask(${task.id})"
        >
          Concluir
        </button>

        <button
          class="btn-delete"
          onclick="deletarTask(${task.id})"
        >
          Excluir
        </button>

      </div>

    `;

    tasksContainer.appendChild(div);

  });

}



async function carregarConcluidas(){

  const response =
  await fetch(`${API}/concluidas`);

  const tasks = await response.json();

  concluidasContainer.innerHTML = '';



  tasks.forEach(task => {

    const div = document.createElement('div');

    div.classList.add('task');

    div.classList.add('completed');



    div.innerHTML = `

      <h3>${task.titulo}</h3>

      <p>${task.descricao || ''}</p>

    `;

    concluidasContainer.appendChild(div);

  });

}



async function buscarTask(id){

  const response =
  await fetch(`${API}/${id}`);

  const task = await response.json();



  alert(
`Título: ${task.titulo}

Descrição: ${task.descricao}`
  );

}



async function editarTask(id){

  const novoTitulo =
  prompt('Novo título da tarefa:');

  if(!novoTitulo) return;



  await fetch(`${API}/${id}`, {

    method:'PUT',

    headers:{
      'Content-Type':'application/json'
    },

    body: JSON.stringify({
      titulo: novoTitulo
    })

  });

  carregarTudo();

}



async function concluirTask(id){

  await fetch(`${API}/${id}/concluir`, {
    method:'PATCH'
  });

  carregarTudo();

}



async function deletarTask(id){

  await fetch(`${API}/${id}`, {
    method:'DELETE'
  });

  carregarTudo();

}



function carregarTudo(){

  carregarTasks();

  carregarConcluidas();

}



if ('serviceWorker' in navigator) {

  navigator.serviceWorker
  .register('./sw.js');

}


carregarTudo();