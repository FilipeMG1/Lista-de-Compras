// Seleciona o input e a lista
const input = document.querySelector('.list-container input');
const list = document.querySelector('.item-container ul');
const buttonToAdd = document.querySelector('.add-item');
const alert = document.getElementById('alert');

// Escuta o clique do botão
buttonToAdd.addEventListener('click', () => {
  const text = input.value;

  if (text != '') { // impede a adição de item vazio
    addItem(text);
    input.value = ''; // limpa o campo
  };

});

// Função que cria o <li> e insere na lista
function addItem(text) {
  const li = document.createElement('li');
  li.innerHTML = `
    <label class="box">
      <input type="checkbox">
    </label>

    <span>${text}</span>

    <button class="delete-btn">
      <img src="./img/Frame-3.png" alt="Excluir">
    </button>
  `;

  // comportamento: remover o item ao clicar no botão
  li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
  });

  // adiciona o li na lista
  list.appendChild(li);

  // Função que deixa o alerta visivél
  li.querySelector('.delete-btn').addEventListener('click', () => {
    alert.classList.remove('alert-off');
    alert.classList.add('alert-on');
  });

  // Função que deixa o alerta invisivel
  alert.querySelector('.alert-remove-btn').addEventListener('click', () => {
    alert.classList.remove('alert-on');
    alert.classList.add('alert-off');
  });
}
