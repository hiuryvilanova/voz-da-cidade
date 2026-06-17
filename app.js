// Voz da Cidade - Plataforma de Participação Popular
// Lógica de Estado, Persistência e UI Reativa

// --- CONFIGURAÇÃO E DADOS DE TESTE ---
const STORAGE_KEY = 'voz_da_cidade_proposals';
const LIKES_KEY = 'voz_da_cidade_liked_props';

const CATEGORY_NAMES = {
  'saude': 'Saúde',
  'educacao': 'Educação',
  'seguranca': 'Segurança',
  'transporte': 'Transporte & Mobilidade',
  'infraestrutura': 'Infraestrutura',
  'cultura': 'Cultura & Lazer',
  'meio-ambiente': 'Meio Ambiente',
  'esporte': 'Esporte',
  'outros': 'Outros'
};

const INITIAL_MOCK_DATA = [
  {
    id: "PROP-1001",
    name: "Carlos Eduardo Santos",
    neighborhood: "Ceilândia",
    category: "saude",
    urgency: "alta",
    description: "Falta crônica de insumos básicos (gaze, esparadrapo, dipirona) na UPA de Ceilândia. Cidadãos precisam comprar do próprio bolso para receber atendimento.",
    likes: 18,
    status: "adotada",
    approved: true,
    whatsapp: "(61) 98123-4567",
    createdAt: "2026-06-10T10:30:00.000Z",
    notes: "Proposta incorporada ao Eixo de Saúde do Plano de Governo. Já conversamos com a equipe regional sobre a logística de distribuição."
  },
  {
    id: "PROP-1002",
    name: "Mariana Alencar",
    neighborhood: "Taguatinga",
    category: "transporte",
    urgency: "media",
    description: "Criação de uma ciclofaixa integrada ligando o centro de Taguatinga à Samambaia. O tráfego de ciclistas trabalhadores é alto e muito perigoso no trecho atual.",
    likes: 27,
    status: "analise",
    approved: true,
    whatsapp: "(61) 99234-5678",
    createdAt: "2026-06-11T14:15:00.000Z",
    notes: "A equipe de mobilidade deve avaliar a viabilidade de extensão da ciclofaixa do Guará/Águas Claras."
  },
  {
    id: "PROP-1003",
    name: "Ricardo Mendes",
    neighborhood: "Samambaia",
    category: "seguranca",
    urgency: "alta",
    description: "Iluminação pública precária na passarela de pedestres da Estação de Metrô Samambaia Sul. O local é muito escuro e já ocorreram vários assaltos a trabalhadores no início da noite.",
    likes: 42,
    status: "nova",
    approved: true,
    whatsapp: "",
    createdAt: "2026-06-12T19:45:00.000Z",
    notes: ""
  },
  {
    id: "PROP-1004",
    name: "Patrícia Souza",
    neighborhood: "Sobradinho",
    category: "educacao",
    urgency: "alta",
    description: "Reforma urgente do parquinho infantil e da área de lazer da escola da QR 4 de Sobradinho. Os brinquedos estão enferrujados e oferecem risco de acidentes sérios para as crianças.",
    likes: 15,
    status: "adotada",
    approved: true,
    whatsapp: "(61) 98345-6789",
    createdAt: "2026-06-13T09:00:00.000Z",
    notes: "O candidato fará uma caminhada em Sobradinho no próximo sábado. Usar essa demanda local para o discurso."
  },
  {
    id: "PROP-1005",
    name: "Julio Cesar",
    neighborhood: "Plano Piloto",
    category: "infraestrutura",
    urgency: "media",
    description: "Desobstrução e dragagem dos bueiros e das tesourinhas da Asa Norte. Sempre que chove forte no DF, a água acumula e alaga carros e passagens de pedestres secundárias.",
    likes: 9,
    status: "nova",
    approved: true,
    whatsapp: "",
    createdAt: "2026-06-14T08:20:00.000Z",
    notes: ""
  },
  {
    id: "PROP-1006",
    name: "Fernanda Lima",
    neighborhood: "Guará",
    category: "cultura",
    urgency: "baixa",
    description: "Criação de um projeto piloto de 'Cinema na Praça' mensal na Praça da Moda do Guará, utilizando projetores e telão inflável para exibir curtas-metragens de diretores de Brasília e filmes infantis gratuitos.",
    likes: 22,
    status: "analise",
    approved: true,
    whatsapp: "(61) 99456-7890",
    createdAt: "2026-06-14T16:40:00.000Z",
    notes: "Boa iniciativa cultural. O polo de moda do Guará tem espaço excelente para isso."
  },
  {
    id: "PROP-1007",
    name: "",
    neighborhood: "Recanto das Emas",
    category: "meio-ambiente",
    urgency: "media",
    description: "Instalação de Ecopontos no Recanto das Emas para descarte correto de lixo eletrônico, pilhas e móveis velhos. Moradores acabam descartando em áreas verdes públicas por falta de opção.",
    likes: 12,
    status: "nova",
    approved: true,
    whatsapp: "",
    createdAt: "2026-06-15T11:10:00.000Z",
    notes: ""
  },
  {
    id: "PROP-1008",
    name: "Tiago Nogueira",
    neighborhood: "Santa Maria",
    category: "esporte",
    urgency: "baixa",
    description: "Revitalização da quadra poliesportiva de Santa Maria (QR 118) com pintura do piso, troca de tabelas de basquete danificadas e instalação de refletores de LED para prática noturna.",
    likes: 19,
    status: "nova",
    approved: true,
    whatsapp: "(61) 98567-8901",
    createdAt: "2026-06-15T15:30:00.000Z",
    notes: ""
  },
  {
    id: "PROP-1009",
    name: "Ana Beatriz",
    neighborhood: "Águas Claras",
    category: "saude",
    urgency: "alta",
    description: "Implantação de um centro de atendimento básico de saúde 24h ou ampliação do posto de Águas Claras. Com o aumento vertical da população, a UBS local não está dando conta da demanda diurna.",
    likes: 56,
    status: "adotada",
    approved: true,
    whatsapp: "",
    createdAt: "2026-06-16T12:00:00.000Z",
    notes: "Ponto importante de infraestrutura de saúde para as RAs de adensamento vertical rápido."
  },
  {
    id: "PROP-1010",
    name: "Roberto Dias",
    neighborhood: "Vicente Pires",
    category: "infraestrutura",
    urgency: "alta",
    description: "Melhoria e finalização das obras de drenagem pluvial nas ruas internas da Vicente Pires. O asfalto de várias ruas afunda e as enxurradas são perigosas para os moradores na época de chuvas.",
    likes: 28,
    status: "nova",
    approved: true,
    whatsapp: "(61) 99678-9012",
    createdAt: "2026-06-16T17:15:00.000Z",
    notes: "Vicente Pires tem histórico de problemas pluviais. Essa demanda é extremamente prioritária."
  }
];

// --- SISTEMA DE ESTADO ---
function getProposals() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    // Inicializar com mock data na primeira visita
    saveProposals(INITIAL_MOCK_DATA);
    return INITIAL_MOCK_DATA;
  }
  return JSON.parse(data);
}

function saveProposals(proposals) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
}

function getLikedProposals() {
  const data = localStorage.getItem(LIKES_KEY);
  return data ? JSON.parse(data) : [];
}

function saveLikedProposals(likedIds) {
  localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds));
}

// --- UTILITÁRIOS DE UI ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '';
  if (type === 'success') {
    icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  } else if (type === 'info') {
    icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
  } else if (type === 'danger') {
    icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
  }

  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);

  // Trigger anim
  setTimeout(() => toast.classList.add('show'), 50);

  // Remover após 3.5s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

function formatDate(dateString) {
  const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
  return new Date(dateString).toLocaleDateString('pt-BR', options);
}

// --- PORTAL PÚBLICO (index.html) ---
if (document.body.classList.contains('public-theme')) {
  const form = document.getElementById('proposal-form');
  const searchInput = document.getElementById('search-input');
  const filterCategory = document.getElementById('filter-category');
  const container = document.getElementById('proposals-container');
  const countDisplay = document.getElementById('feed-count-display');

  // Inicializar Página do Cidadão
  document.addEventListener('DOMContentLoaded', () => {
    renderPublicFeed();
    
    // Listeners de filtro e pesquisa
    if (searchInput) searchInput.addEventListener('input', renderPublicFeed);
    if (filterCategory) filterCategory.addEventListener('change', renderPublicFeed);
  });

  // Enviar Formulário
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('input-name').value.trim();
      const whatsapp = document.getElementById('input-whatsapp').value.trim();
      const neighborhood = document.getElementById('select-neighborhood').value;
      const category = document.getElementById('select-category').value;
      const urgency = document.querySelector('input[name="urgency"]:checked').value;
      const description = document.getElementById('textarea-description').value.trim();
      const lgpdAccepted = document.getElementById('checkbox-lgpd').checked;

      // Validação Básica
      let isValid = true;
      if (!neighborhood) {
        showToast('A Região Administrativa é obrigatória.', 'danger');
        document.getElementById('select-neighborhood').focus();
        isValid = false;
      } else if (!category) {
        showToast('Por favor, selecione uma categoria.', 'danger');
        document.getElementById('select-category').focus();
        isValid = false;
      } else if (!description || description.length < 10) {
        showToast('Descreva a sugestão com pelo menos 10 caracteres.', 'danger');
        document.getElementById('textarea-description').focus();
        isValid = false;
      } else if (!lgpdAccepted) {
        showToast('Você precisa autorizar os termos de divulgação (LGPD).', 'danger');
        document.getElementById('checkbox-lgpd').focus();
        isValid = false;
      }

      if (!isValid) return;

      const proposals = getProposals();
      
      // Criar ID único incremental
      const nextIdNum = proposals.length > 0 
        ? Math.max(...proposals.map(p => parseInt(p.id.split('-')[1]))) + 1 
        : 1001;
      
      const newProposal = {
        id: `PROP-${nextIdNum}`,
        name: name || "",
        whatsapp: whatsapp || "",
        neighborhood: neighborhood,
        category: category,
        urgency: urgency,
        description: description,
        likes: 0,
        status: "nova",
        approved: false, // Inicia como pendente (moderação)
        createdAt: new Date().toISOString(),
        notes: ""
      };

      proposals.push(newProposal);
      saveProposals(proposals);

      showToast('Obrigado! Sua proposta foi enviada para análise da nossa equipe.', 'success');
      form.reset();
      
      // Reseta também a urgência marcada para "baixa" por padrão
      document.getElementById('urgency-low').checked = true;

      renderPublicFeed();
    });
  }

  // Renderizar Feed Público
  function renderPublicFeed() {
    if (!container) return;

    const proposals = getProposals();
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const catFilter = filterCategory ? filterCategory.value : 'all';

    // Filtrar dados
    let filtered = proposals.filter(p => {
      // Apenas propostas aprovadas aparecem no feed público
      if (p.approved !== true) return false;

      // Filtro de Categoria
      const matchCat = catFilter === 'all' || p.category === catFilter;
      
      // Filtro de Texto (Busca em descrição, bairro, autor e ID)
      const textToSearch = `${p.description} ${p.neighborhood} ${p.name || 'anônimo'} ${p.id}`.toLowerCase();
      const matchText = query === '' || textToSearch.includes(query);

      return matchCat && matchText;
    });

    // Ordenar: Ideias Adotadas primeiro, depois mais votadas/curtidas, depois data de criação
    filtered.sort((a, b) => {
      // Adotadas no topo têm um peso visual, mas aqui ordenaremos por Likes descrescente
      if (b.likes !== a.likes) {
        return b.likes - a.likes;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    // Atualizar Contagem
    if (countDisplay) {
      countDisplay.textContent = `${filtered.length} ${filtered.length === 1 ? 'sugestão encontrada' : 'sugestões encontradas'}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          <h3>Nenhuma sugestão encontrada</h3>
          <p>Experimente mudar o filtro de categoria ou buscar por outro termo.</p>
        </div>
      `;
      return;
    }

    const likedIds = getLikedProposals();

    container.innerHTML = filtered.map(p => {
      const isLiked = likedIds.includes(p.id);
      const categoryLabel = CATEGORY_NAMES[p.category] || p.category;
      
      // Urgência e Status
      const urgencyClass = `badge-urg-${p.urgency}`;
      let statusLabel = '';
      let statusClass = '';
      
      if (p.status === 'nova') { statusLabel = 'Nova'; statusClass = 'badge-status-nova'; }
      else if (p.status === 'analise') { statusLabel = 'Em Análise'; statusClass = 'badge-status-analise'; }
      else if (p.status === 'adotada') { statusLabel = 'Adotada na Campanha'; statusClass = 'badge-status-adotada'; }
      else if (p.status === 'arquivada') { statusLabel = 'Arquivada'; statusClass = 'badge-status-arquivada'; }

      const authorName = p.name ? p.name : 'Cidadão Anônimo';
      const initial = authorName.charAt(0).toUpperCase();

      return `
        <article class="proposal-card" id="card-${p.id}">
          <div class="proposal-card-header">
            <div class="badge-group">
              <span class="badge badge-cat-${p.category}">${categoryLabel}</span>
              <span class="badge ${urgencyClass}">${p.urgency} urgência</span>
            </div>
            <span class="proposal-id">${p.id}</span>
          </div>

          <div class="proposal-card-body">
            <p>${p.description}</p>
          </div>

          <div class="proposal-card-footer">
            <div class="proposal-meta">
              <div class="proposal-author-box">
                <div class="author-avatar">${initial}</div>
                <div>
                  <span class="proposal-neighborhood">${p.neighborhood}</span>
                  <span style="color:var(--text-muted); margin:0 4px;">&bull;</span>
                  <span class="proposal-date">${formatDate(p.createdAt)}</span>
                </div>
              </div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px;">
                Por: ${authorName}
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:12px;">
              <span class="badge ${statusClass}">${statusLabel}</span>
              <button class="like-button ${isLiked ? 'liked' : ''}" data-id="${p.id}">
                <svg width="14" height="14" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <span class="like-count">${p.likes}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach click listeners to like buttons
    container.querySelectorAll('.like-button').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const propId = this.getAttribute('data-id');
        toggleLike(propId);
      });
    });
  }

  // Like Toggle Logic
  function toggleLike(id) {
    const proposals = getProposals();
    const likedIds = getLikedProposals();
    const propIndex = proposals.findIndex(p => p.id === id);

    if (propIndex === -1) return;

    const likeIndex = likedIds.indexOf(id);

    if (likeIndex === -1) {
      // Like
      likedIds.push(id);
      proposals[propIndex].likes += 1;
      showToast('Obrigado pelo seu voto de apoio!', 'success');
    } else {
      // Remove Like
      likedIds.splice(likeIndex, 1);
      proposals[propIndex].likes = Math.max(0, proposals[propIndex].likes - 1);
      showToast('Apoio removido.', 'info');
    }

    saveProposals(proposals);
    saveLikedProposals(likedIds);
    renderPublicFeed();
  }
}

// --- PORTAL ADMINISTRATIVO (admin.html) ---
if (document.body.classList.contains('admin-theme')) {
  // Elements
  const btnGenerateMock = document.getElementById('btn-generate-mock');
  const btnResetDb = document.getElementById('btn-reset-db');
  const searchInput = document.getElementById('admin-search-input');
  const filterCategory = document.getElementById('admin-filter-category');
  const filterStatus = document.getElementById('admin-filter-status');
  const filterApproved = document.getElementById('admin-filter-approved');
  const tableBody = document.getElementById('admin-table-body');
  const btnExportCsv = document.getElementById('btn-export-csv');

  // Metrics elements
  const metricTotal = document.getElementById('metric-total');
  const metricAdotadas = document.getElementById('metric-adotadas');
  const metricUrgentes = document.getElementById('metric-urgentes');
  const metricVotos = document.getElementById('metric-votos');

  // Modal elements
  const detailsModal = document.getElementById('details-modal');
  const modalClose = document.getElementById('btn-close-modal');
  const modalContent = document.getElementById('modal-content');
  const modalStatusSelect = document.getElementById('modal-status-select');
  const modalApprovedSelect = document.getElementById('modal-approved-select');
  const btnSaveModal = document.getElementById('btn-save-modal');

  let activeProposalId = null; // ID da proposta em edição no modal

  // Inicializar Página Administrativa
  document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();

    // Toolbar Listeners
    if (searchInput) searchInput.addEventListener('input', renderAdminTable);
    if (filterCategory) filterCategory.addEventListener('change', renderAdminTable);
    if (filterStatus) filterStatus.addEventListener('change', renderAdminTable);
    if (filterApproved) filterApproved.addEventListener('change', renderAdminTable);
    if (btnExportCsv) btnExportCsv.addEventListener('click', handleExportCSV);

    // Database Control Listeners
    if (btnGenerateMock) btnGenerateMock.addEventListener('click', handleGenerateMock);
    if (btnResetDb) btnResetDb.addEventListener('click', handleResetDB);

    // Modal Close
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (detailsModal) {
      detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) closeModal();
      });
    }

    // Modal Save
    if (btnSaveModal) btnSaveModal.addEventListener('click', saveModalChanges);
  });

  // Atualizar Todo o Painel
  function updateDashboard() {
    renderAdminTable();
    updateMetrics();
    renderAnalyticsCharts();
  }

  // Métricas Principais
  function updateMetrics() {
    const proposals = getProposals();

    const total = proposals.length;
    const adotadas = proposals.filter(p => p.status === 'adotada').length;
    const urgentes = proposals.filter(p => p.urgency === 'alta').length;
    const votos = proposals.reduce((acc, p) => acc + p.likes, 0);

    if (metricTotal) metricTotal.textContent = total;
    if (metricAdotadas) metricAdotadas.textContent = adotadas;
    if (metricUrgentes) metricUrgentes.textContent = urgentes;
    if (metricVotos) metricVotos.textContent = votos;
  }

  // Renderizar Gráficos (HTML / CSS Moderno)
  function renderAnalyticsCharts() {
    const proposals = getProposals();

    // 1. Sugestões por Categoria
    const catWrapper = document.getElementById('category-chart-wrapper');
    if (catWrapper) {
      const counts = {};
      Object.keys(CATEGORY_NAMES).forEach(k => counts[k] = 0);
      proposals.forEach(p => {
        if (counts[p.category] !== undefined) counts[p.category]++;
      });

      // Ordenar categorias pelo volume de sugestões
      const sortedCats = Object.keys(counts)
        .map(key => ({ key, name: CATEGORY_NAMES[key], count: counts[key] }))
        .sort((a, b) => b.count - a.count);

      const maxCount = Math.max(...sortedCats.map(c => c.count), 1);

      catWrapper.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:12px; width:100%; height:100%; overflow-y:auto; padding-right:6px;">
          ${sortedCats.map(c => {
            const pct = (c.count / maxCount) * 100;
            return `
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="width:120px; font-size:12px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; color:var(--text-main);" title="${c.name}">
                  ${c.name}
                </div>
                <div style="flex:1; background:rgba(255,255,255,0.05); height:12px; border-radius:6px; overflow:hidden; position:relative;">
                  <div style="width:${pct}%; background:linear-gradient(90deg, var(--primary), var(--secondary)); height:100%; border-radius:6px; transition:width 0.8s ease-out;"></div>
                </div>
                <div style="width:24px; text-align:right; font-size:12px; font-weight:600; color:var(--text-main);">
                  ${c.count}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // 2. Demandas por Bairro (Top 5)
    const neighWrapper = document.getElementById('neighborhood-chart-wrapper');
    if (neighWrapper) {
      const counts = {};
      proposals.forEach(p => {
        const b = p.neighborhood.trim();
        if (b) {
          counts[b] = (counts[b] || 0) + 1;
        }
      });

      const sortedNeighs = Object.keys(counts)
        .map(key => ({ name: key, count: counts[key] }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Apenas top 5 bairros

      const maxCount = Math.max(...sortedNeighs.map(n => n.count), 1);

      if (sortedNeighs.length === 0) {
        neighWrapper.innerHTML = `
          <div style="font-size:12px; color:var(--text-muted); text-align:center; padding-top:40px;">Sem dados de bairros suficientes.</div>
        `;
      } else {
        neighWrapper.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:16px; width:100%; height:100%; justify-content:center;">
            ${sortedNeighs.map(n => {
              const pct = (n.count / maxCount) * 100;
              return `
                <div style="display:flex; flex-direction:column; gap:6px;">
                  <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-main);">
                    <span>${n.name}</span>
                    <span style="font-weight:600;">${n.count} ${n.count === 1 ? 'demanda' : 'demandas'}</span>
                  </div>
                  <div style="background:rgba(255,255,255,0.05); height:8px; border-radius:4px; overflow:hidden;">
                    <div style="width:${pct}%; background:linear-gradient(90deg, #6366f1, #3b82f6); height:100%; border-radius:4px; transition:width 0.8s ease-out;"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }
  }

  // Renderizar Tabela do Administrador
  function renderAdminTable() {
    if (!tableBody) return;

    const proposals = getProposals();
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const catFilter = filterCategory ? filterCategory.value : 'all';
    const statusFilter = filterStatus ? filterStatus.value : 'all';
    const approvedFilter = filterApproved ? filterApproved.value : 'all';

    // Filtragem avançada
    let filtered = proposals.filter(p => {
      const matchCat = catFilter === 'all' || p.category === catFilter;
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      
      let matchApproved = true;
      if (approvedFilter === 'pending') matchApproved = p.approved !== true;
      else if (approvedFilter === 'approved') matchApproved = p.approved === true;
      
      const textToSearch = `${p.description} ${p.neighborhood} ${p.name || 'anônimo'} ${p.id}`.toLowerCase();
      const matchText = query === '' || textToSearch.includes(query);

      return matchCat && matchStatus && matchApproved && matchText;
    });

    // Ordenar tabela por data decrescente por padrão (mais recentes primeiro)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-state" style="text-align:center; padding:32px 0;">
            <p>Nenhuma sugestão cadastrada ou encontrada com os filtros antigos.</p>
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(p => {
      const categoryLabel = CATEGORY_NAMES[p.category] || p.category;
      const author = p.name ? p.name : 'Anônimo';
      
      // Urgência Badges
      let urgencyBadge = '';
      if (p.urgency === 'baixa') urgencyBadge = `<span class="badge badge-urg-baixa">Baixa</span>`;
      else if (p.urgency === 'media') urgencyBadge = `<span class="badge badge-urg-media">Média</span>`;
      else if (p.urgency === 'alta') urgencyBadge = `<span class="badge badge-urg-alta">Alta</span>`;

      // Status Badges
      let statusBadge = '';
      if (p.status === 'nova') statusBadge = `<span class="badge badge-status-nova">Nova</span>`;
      else if (p.status === 'analise') statusBadge = `<span class="badge badge-status-analise">Em Análise</span>`;
      else if (p.status === 'adotada') statusBadge = `<span class="badge badge-status-adotada">Adotada</span>`;
      else if (p.status === 'arquivada') statusBadge = `<span class="badge badge-status-arquivada">Arquivada</span>`;

      // Moderação Badge
      let approvedBadge = p.approved === true 
        ? `<span class="badge badge-status-adotada" style="font-size:9px; margin-left:4px; padding:2px 6px;">Pública</span>` 
        : `<span class="badge badge-status-analise" style="font-size:9px; margin-left:4px; padding:2px 6px;">Pendente</span>`;

      return `
        <tr id="row-${p.id}">
          <td style="font-weight:600; color:var(--text-main); font-family:var(--font-title);">${p.id}</td>
          <td>${author}</td>
          <td style="font-weight:500;">${p.neighborhood}</td>
          <td><span class="badge badge-cat-${p.category}">${categoryLabel}</span></td>
          <td>${urgencyBadge}</td>
          <td style="font-weight:600;">${p.likes}</td>
          <td><div style="display:flex; flex-direction:column; gap:4px; align-items:flex-start;">${statusBadge}${approvedBadge}</div></td>
          <td style="text-align: right;">
            <button class="btn btn-outline btn-sm btn-details" data-id="${p.id}">
              Gerenciar
            </button>
          </td>
        </tr>
      `;
    }).join('');

    // Attach listeners to "Details" Buttons
    tableBody.querySelectorAll('.btn-details').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        openModal(id);
      });
    });
  }

  // Abrir Modal de Detalhes
  function openModal(id) {
    const proposals = getProposals();
    const p = proposals.find(item => item.id === id);
    if (!p) return;

    activeProposalId = id;
    const categoryLabel = CATEGORY_NAMES[p.category] || p.category;

    if (modalStatusSelect) {
      modalStatusSelect.value = p.status;
    }
    if (modalApprovedSelect) {
      modalApprovedSelect.value = p.approved === true ? 'true' : 'false';
    }

    if (modalContent) {
      const authorName = p.name ? p.name : 'Cidadão Anônimo';
      
      let urgencyBadge = '';
      if (p.urgency === 'baixa') urgencyBadge = `<span class="badge badge-urg-baixa">Baixa</span>`;
      else if (p.urgency === 'media') urgencyBadge = `<span class="badge badge-urg-media">Média</span>`;
      else if (p.urgency === 'alta') urgencyBadge = `<span class="badge badge-urg-alta">Alta</span>`;

      const waFormatted = p.whatsapp ? p.whatsapp.replace(/\D/g, '') : '';
      const whatsappInfo = p.whatsapp 
        ? `<a href="https://wa.me/55${waFormatted}" target="_blank" style="color:#10b981; font-weight:600; display:inline-flex; align-items:center; gap:4px; text-decoration:underline;" title="Chamar no WhatsApp">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
             ${p.whatsapp} (Conversar)
           </a>` 
        : '<span style="color:var(--text-muted);">Não informado</span>';

      modalContent.innerHTML = `
        <div class="modal-info-grid">
          <div class="modal-info-item">
            <span class="modal-info-label">Cidadão</span>
            <span class="modal-info-value">${authorName}</span>
          </div>
          <div class="modal-info-item">
            <span class="modal-info-label">WhatsApp de Contato</span>
            <span class="modal-info-value">${whatsappInfo}</span>
          </div>
          <div class="modal-info-item">
            <span class="modal-info-label">Bairro / RA</span>
            <span class="modal-info-value">${p.neighborhood}</span>
          </div>
          <div class="modal-info-item">
            <span class="modal-info-label">Tema / Categoria</span>
            <span class="modal-info-value">
              <span class="badge badge-cat-${p.category}">${categoryLabel}</span>
            </span>
          </div>
          <div class="modal-info-item">
            <span class="modal-info-label">Urgência</span>
            <span class="modal-info-value">${urgencyBadge}</span>
          </div>
          <div class="modal-info-item">
            <span class="modal-info-label">Apoio Popular (Votos)</span>
            <span class="modal-info-value" style="font-weight:700;">${p.likes} likes</span>
          </div>
          <div class="modal-info-item" style="grid-column: span 2;">
            <span class="modal-info-label">Enviado em</span>
            <span class="modal-info-value">${formatDate(p.createdAt)}</span>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:6px;">
          <span class="modal-info-label">Descrição da Sugestão / Problema</span>
          <div class="modal-proposal-text">${p.description}</div>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label for="modal-notes">Notas Internas da Assessoria (Não visíveis ao público)</label>
          <textarea id="modal-notes" class="form-control" rows="4" placeholder="Adicione observações da assessoria, links para outras propostas, planos de ação ou detalhes de reuniões...">${p.notes || ''}</textarea>
        </div>
      `;
    }

    if (detailsModal) {
      detailsModal.classList.add('open');
    }
  }

  // Fechar Modal
  function closeModal() {
    if (detailsModal) {
      detailsModal.classList.remove('open');
    }
    activeProposalId = null;
  }

  // Salvar Alterações do Modal
  function saveModalChanges() {
    if (!activeProposalId) return;

    const proposals = getProposals();
    const pIndex = proposals.findIndex(p => p.id === activeProposalId);

    if (pIndex === -1) return;

    const newStatus = modalStatusSelect.value;
    const newApproved = document.getElementById('modal-approved-select').value === 'true';
    const newNotes = document.getElementById('modal-notes').value.trim();

    proposals[pIndex].status = newStatus;
    proposals[pIndex].approved = newApproved;
    proposals[pIndex].notes = newNotes;

    saveProposals(proposals);
    showToast('Proposta atualizada com sucesso!', 'success');
    closeModal();
    updateDashboard();
  }

  // Exportar para CSV
  function handleExportCSV() {
    const proposals = getProposals();
    if (proposals.length === 0) {
      showToast('Não há propostas para exportar.', 'danger');
      return;
    }

    let csvRows = [];
    // Cabeçalho
    csvRows.push("ID;Cidadao;Bairro;Categoria;Urgencia;Votos;Status;Data;Descricao;Notas Internas");
    
    proposals.forEach(p => {
      // Limpar quebras de linha nas descrições para evitar corrupção de linhas no CSV
      const cleanedDesc = p.description.replace(/"/g, '""').replace(/\r?\n|\r/g, " ");
      const cleanedNotes = (p.notes || "").replace(/"/g, '""').replace(/\r?\n|\r/g, " ");
      
      let row = [
        p.id,
        p.name || "Anonimo",
        p.neighborhood,
        p.category,
        p.urgency,
        p.likes,
        p.status,
        p.createdAt.substring(0, 10),
        `"${cleanedDesc}"`,
        `"${cleanedNotes}"`
      ].join(";");
      csvRows.push(row);
    });
    
    const csvString = "\uFEFF" + csvRows.join("\r\n"); // Adiciona BOM para que o Excel identifique UTF-8
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `demandas_campanha_${new Date().toISOString().substring(0,10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Arquivo CSV gerado com sucesso!', 'success');
  }

  // Gerar Dados de Teste
  function handleGenerateMock() {
    // Mesclar dados mock com os existentes, evitando duplicar IDs
    const proposals = getProposals();
    const existingIds = proposals.map(p => p.id);

    let addedCount = 0;
    INITIAL_MOCK_DATA.forEach(mock => {
      if (!existingIds.includes(mock.id)) {
        proposals.push(mock);
        addedCount++;
      }
    });

    // Se todos já existem, apenas reinicia o banco com o mock original para garantir que as alterações sejam zeradas
    if (addedCount === 0) {
      saveProposals(INITIAL_MOCK_DATA);
      showToast('Banco restaurado para o estado inicial padrão.', 'info');
    } else {
      saveProposals(proposals);
      showToast(`${addedCount} propostas de teste adicionadas com sucesso!`, 'success');
    }

    updateDashboard();
  }

  // Resetar Banco de Dados
  function handleResetDB() {
    if (confirm('Atenção: Isso removerá permanentemente todas as sugestões enviadas. Tem certeza de que deseja limpar o banco de dados?')) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LIKES_KEY);
      
      // Limpa a tabela da UI imediatamente
      if (tableBody) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="8" class="empty-state" style="text-align:center; padding:32px 0;">
              <p>Nenhuma sugestão cadastrada ou encontrada com os filtros atuais.</p>
            </td>
          </tr>
        `;
      }
      
      showToast('Banco de dados limpo com sucesso.', 'info');
      updateDashboard();
    }
  }
}
