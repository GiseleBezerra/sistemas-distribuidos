const BASE_URL = 'https://technoworks.com.br';

const raInput = document.getElementById('ra');
const limitInput = document.getElementById('limit');
const output = document.getElementById('output');
const statusText = document.getElementById('status');
const itemResult = document.getElementById('itemResult');

const createName = document.getElementById('createName');
const createAddress = document.getElementById('createAddress');
const createPhone = document.getElementById('createPhone');

const itemIdInput = document.getElementById('itemId');
const putName = document.getElementById('putName');
const putAddress = document.getElementById('putAddress');
const putPhone = document.getElementById('putPhone');
const patchName = document.getElementById('patchName');
const patchAddress = document.getElementById('patchAddress');
const patchPhone = document.getElementById('patchPhone');

const btnList = document.getElementById('btnList');
const btnClear = document.getElementById('btnClear');
const btnCreate = document.getElementById('btnCreate');
const btnPut = document.getElementById('btnPut');
const btnPatch = document.getElementById('btnPatch');
const btnDelete = document.getElementById('btnDelete');

function setStatus(message, type = 'info') {
  statusText.textContent = message;
  statusText.style.color = type === 'error' ? '#b91c1c' : '#1d4ed8';
}

function showResponse(result) {
  output.textContent = JSON.stringify(result, null, 2);
}

function renderItemResult(data) {
  if (!data) {
    itemResult.textContent = 'Nenhum resultado para mostrar.';
    return;
  }

  if (Array.isArray(data)) {
    if (!data.length) {
      itemResult.textContent = 'Nenhum item encontrado.';
      return;
    }

    const rows = data.map(renderObject).join('\n\n');
    itemResult.textContent = rows;
    return;
  }

  itemResult.textContent = renderObject(data);
}

function renderObject(obj) {
  return Object.entries(obj)
    .map(([key, value]) => `${key}: ${typeof value === 'object' ? JSON.stringify(value) : value}`)
    .join('\n');
}

function makeQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || String(value).trim() === '') {
      return;
    }
    query.append(key, String(value));
  });
  return query.toString();
}

async function fetchApi(path, params = {}) {
  const query = makeQuery(params);
  const url = `${BASE_URL}${path}${query ? `?${query}` : ''}`;
  setStatus(`Requisitando: ${url}`);
  showResponse({ status: 'Chamando API...', url });

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    const contentType = response.headers.get('content-type') || '';
    let data;

    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = { text: await response.text() };
    }

    showResponse({ url, status: response.status, data });
    return data;
  } catch (error) {
    showResponse({ error: error.message });
    setStatus('Erro na requisição. Veja o JSON abaixo.', 'error');
    throw error;
  }
}

function buildPayload(nameField, addressField, phoneField) {
  const payload = {
    nome: nameField.value.trim(),
    endereco: addressField.value.trim(),
    telefone: phoneField.value.trim(),
  };
  return Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== ''));
}

function getRa() {
  const ra = raInput.value.trim();
  if (!ra) {
    throw new Error('Informe o RA do aluno.');
  }
  return ra;
}

function getItemId() {
  const itemId = itemIdInput.value.trim();
  if (!itemId) {
    throw new Error('Informe o ID do item.');
  }
  return itemId;
}

btnList.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const limit = limitInput.value ? Number(limitInput.value) : undefined;
    const data = await fetchApi(`/easy/get/${encodeURIComponent(ra)}`, { limite: limit });
    setStatus('Itens carregados com sucesso.');
    renderItemResult(data?.dados || []);
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

btnClear.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const data = await fetchApi(`/easy/delete/${encodeURIComponent(ra)}`);
    setStatus(`Banco limpo. Itens removidos: ${data?.removidos ?? 'desconhecido'}`);
    itemResult.textContent = 'Banco do aluno limpo.';
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

btnCreate.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const payload = buildPayload(createName, createAddress, createPhone);
    if (!Object.keys(payload).length) {
      throw new Error('Preencha pelo menos um campo para criar o item.');
    }
    const data = await fetchApi(`/easy/post/${encodeURIComponent(ra)}`, payload);
    setStatus('Item criado com sucesso.');
    renderItemResult(data?.dados || data);
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

btnPut.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const itemId = getItemId();
    const payload = buildPayload(putName, putAddress, putPhone);
    if (!Object.keys(payload).length) {
      throw new Error('Preencha pelo menos um campo para substituir o item.');
    }
    const data = await fetchApi(`/easy/put/${encodeURIComponent(ra)}/${encodeURIComponent(itemId)}`, payload);
    setStatus('Item substituído com sucesso.');
    renderItemResult(data?.dados || data);
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

btnPatch.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const itemId = getItemId();
    const payload = buildPayload(patchName, patchAddress, patchPhone);
    if (!Object.keys(payload).length) {
      throw new Error('Preencha pelo menos um campo para atualizar o item.');
    }
    const data = await fetchApi(`/easy/patch/${encodeURIComponent(ra)}/${encodeURIComponent(itemId)}`, payload);
    setStatus('Item atualizado com sucesso.');
    renderItemResult(data?.dados || data);
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

btnDelete.addEventListener('click', async () => {
  try {
    const ra = getRa();
    const itemId = getItemId();
    const data = await fetchApi(`/easy/delete/${encodeURIComponent(ra)}/${encodeURIComponent(itemId)}`);
    setStatus('Item excluído com sucesso.');
    renderItemResult({ mensagem: data?.mensagem || 'Item removido.' });
  } catch (err) {
    setStatus(err.message, 'error');
  }
});
