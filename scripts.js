document.addEventListener('DOMContentLoaded', function() {
    // =============================================
    // Configuração Inicial e Carregamento de Dados
    // =============================================
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    if (header && main) {
        const headerHeight = header.offsetHeight;
        main.style.paddingTop = `${headerHeight}px`;
    }
    
    // Variável global para armazenar os produtos carregados do CSV
    let productsData = [];
    
    // Função para carregar os produtos do CSV
    function loadProductsFromCSV() {
        showLoader();
        
        fetch('/products.csv')
            .then(response => response.text())
            .then(data => {
                // Parsing do CSV
                const rows = data.split('\n');
                const headers = rows[0].split(',');
                
                // Remover possível linha vazia no final
                const contentRows = rows.slice(1).filter(row => row.trim() !== '');
                
                // Converter cada linha em um objeto de produto
                productsData = contentRows.map(row => {
                    const values = parseCSVRow(row);
                    const product = {};
                    
                    headers.forEach((header, index) => {
                        product[header.trim()] = values[index]?.trim() || '';
                    });
                    
                    // Adicionar propriedades formatadas para o filtro
                    product.price_numeric = parseFloat(product.price?.replace('R$ ', '')
                        .replace('.', '').replace(',', '.')) || 0;
                    product.rating_numeric = parseFloat(product.rating?.replace('/5', '')) || 0;
                    
                    return product;
                });
                
                // Renderizar produtos na página
                renderProducts(productsData);
                updatePagination();
                hideLoader();
                
                // Salvar no localStorage para acesso mais rápido futuro (opcional)
                try {
                    localStorage.setItem('bragoon_products', JSON.stringify(productsData));
                    localStorage.setItem('bragoon_products_timestamp', Date.now());
                } catch (e) {
                    console.warn('Não foi possível salvar produtos no localStorage:', e);
                }
            })
            .catch(error => {
                console.error('Erro ao carregar produtos:', error);
                // Tentar usar dados em cache se disponíveis
                try {
                    const cachedData = localStorage.getItem('bragoon_products');
                    if (cachedData) {
                        productsData = JSON.parse(cachedData);
                        renderProducts(productsData);
                        updatePagination();
                    }
                } catch (e) {
                    console.error('Não foi possível recuperar cache:', e);
                }
                hideLoader();
            });
    }
    
    // Função auxiliar para analisar corretamente linhas CSV (lida com vírgulas dentro de aspas)
    function parseCSVRow(row) {
        const result = [];
        let startValuePos = 0;
        let inQuotes = false;
        
        for (let i = 0; i < row.length; i++) {
            if (row[i] === '"') {
                inQuotes = !inQuotes;
            } else if (row[i] === ',' && !inQuotes) {
                result.push(row.substring(startValuePos, i).replace(/^"|"$/g, ''));
                startValuePos = i + 1;
            }
        }
        
        // Adicionar o último valor
        result.push(row.substring(startValuePos).replace(/^"|"$/g, ''));
        return result;
    }
    
    // Função para renderizar produtos na página
    function renderProducts(products) {
        const container = document.getElementById('parts-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'part-card';
            card.setAttribute('data-store', product.store || '');
            card.setAttribute('data-menu', product.menu || '');
            card.setAttribute('data-type', product.type || '');
            card.setAttribute('data-filter', product.filter || '');
            card.setAttribute('data-price', product.price_numeric || 0);
            card.setAttribute('data-rating', product.rating_numeric || 0);
            card.setAttribute('data-product-id', product.product_ID || '');
            
            // Criando rating stars
            let ratingHTML = '';
            if (product.rating) {
                const ratingValue = parseFloat(product.rating.split('/')[0]);
                const fullStars = Math.floor(ratingValue);
                const hasHalfStar = (ratingValue - fullStars) >= 0.5;
                const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
                
                ratingHTML = Array(fullStars).fill('<i class="fas fa-star"></i>').join('') +
                    (hasHalfStar ? '<i class="fas fa-star-half-alt"></i>' : '') +
                    Array(emptyStars).fill('<i class="far fa-star"></i>').join('') +
                    `<span>(${product.review_count || 0})</span>`;
            }
            
            card.innerHTML = `
                <div class="part-header">
                    <h3>${product.name || 'Sem nome'}</h3>
                    <span class="store-badge ${(product.store || '').toLowerCase()}">${product.store || ''}</span>
                </div>
                <div class="part-details">
                    <a href="/product_details.html?id=${product.product_ID || ''}" class="product-link">
                        <img src="${product.image_url || '/placeholder.jpg'}" 
                            alt="${product.name || 'Produto'}" 
                            class="product-image" 
                            loading="lazy"             
                            width="200" 
                            height="200">
                    </a>
                    <div class="price-rating-container">
                        <p class="price">${product.price || ''}</p>
                        <div class="rating">
                            ${ratingHTML}
                        </div>
                    </div>
                    <a href="${product.affiliate_link || '#'}" target="_blank" class="compare-btn">Comprar</a>
                </div>
            `;
            
            container.appendChild(card);
        });
        
        // Adiciona listeners para clicar nos produtos
        setupProductLinks();
    }
    
    // Configurar cliques nos links de produtos
    function setupProductLinks() {
        document.querySelectorAll('.product-link').forEach(link => {
            link.addEventListener('click', function(e) {
                // Permite a navegação normal do link (vai para product_details.html)
                // O ID do produto já foi colocado na URL como parâmetro
            });
        });
    }

    // =============================================
    // Listas de Componentes para Filtros Dinâmicos
    // =============================================
    const nvidiaGPUs = [
        "GT 210", "GT 220", "GT 240", "GTS 250", "GTX 260", "GTX 275", "GTX 280", "GTX 285", "GTX 295",
        "GT 430", "GT 440", "GTS 450", "GTX 460", "GTX 465", "GTX 470", "GTX 480",
        "GT 520", "GT 530", "GT 545", "GTS 550 Ti", "GTX 550 Ti", "GTX 560", "GTX 560 Ti", "GTX 570", "GTX 580", "GTX 590",
        "GT 610", "GT 620", "GT 630", "GT 640", "GTX 650", "GTX 650 Ti", "GTX 660", "GTX 660 Ti", "GTX 670", "GTX 680", "GTX 690",
        "GT 710", "GT 720", "GT 730", "GTX 740", "GTX 750", "GTX 750 Ti", "GTX 760", "GTX 760 Ti", "GTX 770", "GTX 780", "GTX 780 Ti", "GTX Titan", "GTX Titan Black", "GTX Titan Z",
        "GTX 950", "GTX 960", "GTX 970", "GTX 980", "GTX 980 Ti", "GTX Titan X",
        "GT 1010", "GT 1030", "GTX 1050", "GTX 1050 Ti", "GTX 1060 3GB", "GTX 1060 6GB", "GTX 1070", "GTX 1070 Ti", "GTX 1080", "GTX 1080 Ti", "GTX Titan X (Pascal)", "GTX Titan XP",
        "GTX 1650", "GTX 1650 Super", "GTX 1660", "GTX 1660 Super", "GTX 1660 Ti",
        "RTX 2060", "RTX 2060 Super", "RTX 2070", "RTX 2070 Super", "RTX 2080", "RTX 2080 Super", "RTX 2080 Ti", "RTX Titan",
        "RTX 3050", "RTX 3060", "RTX 3060 Ti", "RTX 3070", "RTX 3070 Ti", "RTX 3080", "RTX 3080 Ti", "RTX 3090", "RTX 3090 Ti",
        "RTX 4050", "RTX 4060", "RTX 4060 Ti", "RTX 4070", "RTX 4070 Ti", "RTX 4080", "RTX 4090", "RTX 5070", "RTX 5070 TI", "RTX 5080", "RTX 5090"
    ];

    const amdGPUs = [
        "RX 460", "RX 470", "RX 480",
        "RX 550", "RX 560", "RX 570", "RX 580", "RX 590",
        "RX Vega 56", "RX Vega 64", "RX Vega 64 Liquid Cooled",
        "RX 5300", "RX 5300 XT", "RX 5500", "RX 5500 XT", "RX 5600", "RX 5600 XT", "RX 5700", "RX 5700 XT",
        "RX 6400", "RX 6500 XT", "RX 6600", "RX 6600 XT", "RX 6700 XT", "RX 6800", "RX 6800 XT", "RX 6900 XT", "RX 6950 XT",
        "RX 7600", "RX 7700 XT", "RX 7800 XT","RX 7900 GRE", "RX 7900 XT", "RX 7900 XTX", "RX 9070", "RX 9070 XT"
    ];

    const intelGPUs = [
        "Arc A310", "Arc A380", "Arc A580", "Arc A750", "Arc A770",
        "Arc B570", "Arc B580", "Arc B580", "Arc B750", "Arc B770",
    ];

    // =============================================
    // Dropdowns de Menu e Tipo (Nova Implementação)
    // =============================================
    function setupMenuDropdowns() {
        document.querySelectorAll('.type-dropdown a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const menu = this.getAttribute('data-menu');
                const type = this.getAttribute('data-type');
                
                // Remove a seleção ativa de todos os itens
                document.querySelectorAll('.type-dropdown a').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Adiciona a seleção ativa ao item clicado
                this.classList.add('active');
                
                // Aplica os filtros
                applyFilters(menu, type);
            });
        });
    }

    // =============================================
    // Sistema de Filtros
    // =============================================
    function applyFilters(selectedMenu = '', selectedType = '') {
        showLoader();
        
        const selectedStores = Array.from(document.querySelectorAll('input[name="store"]:checked')).map(el => el.value);
        const searchQuery = document.getElementById('search-input').value.toLowerCase();
        
        // Resetar para a primeira página
        currentPage = 1;
        
        // Filtrar os dados de produtos
        const filteredProducts = productsData.filter(product => {
            const menuMatch = !selectedMenu || product.menu === selectedMenu;
            const typeMatch = !selectedType || product.type === selectedType;
            const storeMatch = selectedStores.length === 0 || selectedStores.includes(product.store);
            const nameMatch = !searchQuery || product.name.toLowerCase().includes(searchQuery);
            
            return menuMatch && typeMatch && storeMatch && nameMatch;
        });
        
        // Aplicar ordenação
        const sortOrder = document.getElementById('sort-select').value;
        filteredProducts.sort((a, b) => {
            if (sortOrder === 'price_asc') return a.price_numeric - b.price_numeric;
            if (sortOrder === 'price_desc') return b.price_numeric - a.price_numeric;
            if (sortOrder === 'rating_desc') return b.rating_numeric - a.rating_numeric;
            return 0;
        });
        
        // Renderizar os produtos filtrados
        renderProducts(filteredProducts);
        updatePagination();
        hideLoader();
    }

    // =============================================
    // Ordenação de Produtos
    // =============================================
    function sortProducts() {
        const sortOrder = document.getElementById('sort-select').value;
        
        // Aplicar ordenação diretamente aos elementos já visíveis
        const container = document.getElementById('parts-container');
        const cards = Array.from(container.querySelectorAll('.part-card[style="display: block"]'));
        
        cards.sort((a, b) => {
            const priceA = parseFloat(a.getAttribute('data-price'));
            const priceB = parseFloat(b.getAttribute('data-price'));
            const ratingA = parseFloat(a.getAttribute('data-rating'));
            const ratingB = parseFloat(b.getAttribute('data-rating'));
            
            if (sortOrder === 'price_asc') return priceA - priceB;
            if (sortOrder === 'price_desc') return priceB - priceA;
            if (sortOrder === 'rating_desc') return ratingB - ratingA;
            return 0;
        });
        
        // Reorganiza os cards no container
        cards.forEach(card => container.appendChild(card));
    }

    // =============================================
    // Paginação
    // =============================================
    let currentPage = 1;
    const itemsPerPage = 12;

    function updatePagination() {
        const visibleCards = document.querySelectorAll('.part-card[style="display: block"]');
        const totalItems = visibleCards.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
        
        document.getElementById('total-pages').textContent = totalPages;
        document.getElementById('current-page').textContent = currentPage > totalPages ? 1 : currentPage;
        document.getElementById('prev-page').disabled = currentPage <= 1;
        document.getElementById('next-page').disabled = currentPage >= totalPages;
        
        // Ajustar a página atual se necessário
        if (currentPage > totalPages) {
            currentPage = 1;
        }
        
        // Mostra apenas os itens da página atual
        visibleCards.forEach((card, index) => {
            const page = Math.floor(index / itemsPerPage) + 1;
            card.style.display = page === currentPage ? 'block' : 'none';
        });
    }

    function goToPrevPage() {
        if (currentPage > 1) {
            currentPage--;
            updatePagination();
        }
    }

    function goToNextPage() {
        const totalPages = parseInt(document.getElementById('total-pages').textContent);
        if (currentPage < totalPages) {
            currentPage++;
            updatePagination();
        }
    }

    // =============================================
    // Loader (Indicador de Carregamento)
    // =============================================
    function showLoader() {
        document.getElementById('loading').style.display = 'flex';
    }

    function hideLoader() {
        document.getElementById('loading').style.display = 'none';
    }

    // =============================================
    // Filtros Dinâmicos
    // =============================================
    function generateDynamicFilters(selectedType) {
        const dynamicFiltersContainer = document.getElementById('dynamic-filters');
        if (!dynamicFiltersContainer) return;
        
        dynamicFiltersContainer.innerHTML = '';

        switch (selectedType) {
            case 'gpu':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group" data-brand="nvidia">
                        <h3>GPUs NVIDIA</h3>
                        ${generateGPUList(nvidiaGPUs, 'nvidia')}
                    </div>
                    <div class="filter-group" data-brand="amd">
                        <h3>GPUs AMD</h3>
                        ${generateGPUList(amdGPUs, 'amd')}
                    </div>
                    <div class="filter-group" data-brand="intel">
                        <h3>GPUs Intel</h3>
                        ${generateGPUList(intelGPUs, 'intel')}
                    </div>
                `;
                break;

            case 'cpu':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Modelo de CPU</h3>
                        <label><input type="checkbox" name="cpu" value="i3"> Intel i3<br></label>
                        <label><input type="checkbox" name="cpu" value="i5"> Intel i5<br></label>
                        <label><input type="checkbox" name="cpu" value="i7"> Intel i7<br></label>
                        <label><input type="checkbox" name="cpu" value="i9"> Intel i9<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 3"> Ryzen 3<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 5"> Ryzen 5<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 7"> Ryzen 7<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 9"> Ryzen 9<br></label>
                    </div>
                `;
                break;

            case 'ram':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Tipo de RAM</h3>
                        <label><input type="checkbox" name="ram-type" value="ddr3"> DDR3<br></label>
                        <label><input type="checkbox" name="ram-type" value="ddr4"> DDR4<br></label>
                        <label><input type="checkbox" name="ram-type" value="ddr5"> DDR5<br></label>
                    </div>
                    <div class="filter-group">
                        <h3>Quantidade de Memória</h3>
                        <label><input type="checkbox" name="ram-size" value="8"> 8 GB<br></label>
                        <label><input type="checkbox" name="ram-size" value="16"> 16 GB<br></label>
                        <label><input type="checkbox" name="ram-size" value="24"> 24 GB<br></label>
                        <label><input type="checkbox" name="ram-size" value="32"> 32 GB<br></label>
                    </div>
                    <div class="filter-group">
                        <h3>Número de Sticks</h3>
                        <label><input type="checkbox" name="ram-sticks" value="1"> 1 Stick<br></label>
                        <label><input type="checkbox" name="ram-sticks" value="2"> 2 Sticks<br></label>
                        <label><input type="checkbox" name="ram-sticks" value="4"> 4 Sticks<br></label>
                    </div>
                `;
                break;

            case 'fonte':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Potência da Fonte</h3>
                        <label><input type="checkbox" name="fonte-watts" value="200"> 200W <br></label>
                        <label><input type="checkbox" name="fonte-watts" value="300"> 300W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="400"> 400W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="550"> 500W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="600"> 600W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="700"> 700W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="800"> 800W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="900"> 900W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="1000"> 1000W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="1100"> 1100W<br></label>
                        <label><input type="checkbox" name="fonte-watts" value="1200"> 1200W<br></label>
                    </div>
                `;
                break;

            case 'placa_mae':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Soquete</h3>
                        <label><input type="checkbox" name="socket" value="AM3"> AM3<br></label>
                        <label><input type="checkbox" name="socket" value="AM4"> AM4<br></label>
                        <label><input type="checkbox" name="socket" value="AM5"> AM5<br></label>
                        <label><input type="checkbox" name="socket" value="LGA1151"> LGA1151<br></label>
                        <label><input type="checkbox" name="socket" value="LGA1200"> LGA1200<br></label>
                        <label><input type="checkbox" name="socket" value="LGA1700"> LGA1700<br></label>
                    </div>
                    <div class="filter-group">
                        <h3>Tipo de RAM</h3>
                        <label><input type="checkbox" name="ram-type" value="DDR3"> DDR3<br></label>
                        <label><input type="checkbox" name="ram-type" value="DDR4"> DDR4<br></label>
                        <label><input type="checkbox" name="ram-type" value="DDR5"> DDR5<br></label>
                    </div>
                `;
                break;

            default:
                dynamicFiltersContainer.innerHTML = '';
                break;
        }

        setupCheckboxEvents();
    }

    function setupCheckboxEvents() {
        document.querySelectorAll('#dynamic-filters input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                currentPage = 1;
                applyFilters();
            });
        });
    }

    function generateGPUList(gpuList, brand) {
        const visibleCount = 5;
        const reversedList = [...gpuList].reverse();
        const hiddenGPUs = reversedList.slice(visibleCount);
    
        const visibleHTML = reversedList.slice(0, visibleCount).map(gpu => `
            <label class="gpu-item"><input type="checkbox" name="gpu" value="${gpu.toLowerCase()}"> ${gpu}</label>
        `).join('');
    
        const hiddenHTML = hiddenGPUs.map(gpu => `
            <label class="gpu-item hidden-gpu" style="display:none;"><input type="checkbox" name="gpu" value="${gpu.toLowerCase()}"> ${gpu}</label>
        `).join('');
    
        const showMoreButton = hiddenGPUs.length > 0 ? `
            <button class="show-more" onclick="toggleMoreGPU('${brand}')">Mostrar mais ↑</button>
        ` : '';
    
        return `
            <div class="gpu-list">
                ${visibleHTML}
                <div class="hidden-gpus" id="hidden-gpus-${brand}" style="display:none;">
                    ${hiddenHTML}
                </div>
                ${showMoreButton}
            </div>
        `;
    }

    // =============================================
    // Event Listeners
    // =============================================
    document.getElementById('search-input').addEventListener('input', () => {
        currentPage = 1;
        applyFilters();
    });

    document.getElementById('search-button').addEventListener('click', () => {
        currentPage = 1;
        applyFilters();
    });

    document.getElementById('sort-select')?.addEventListener('change', () => {
        currentPage = 1;
        applyFilters(); // Melhor usar applyFilters que já inclui ordenação
    });

    document.getElementById('prev-page')?.addEventListener('click', goToPrevPage);
    document.getElementById('next-page')?.addEventListener('click', goToNextPage);

    document.querySelectorAll('input[name="store"]').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            currentPage = 1;
            applyFilters();
        });
    });

    // =============================================
    // Inicialização
    // =============================================
    setupMenuDropdowns();
    
    // Tentar usar dados em cache primeiro para carregamento instantâneo
    try {
        const cachedData = localStorage.getItem('bragoon_products');
        const timestamp = localStorage.getItem('bragoon_products_timestamp');
        const now = Date.now();
        const oneHour = 60 * 60 * 1000; // 1 hora em milissegundos
        
        // Usar cache apenas se existir e for recente (menos de 1 hora)
        if (cachedData && timestamp && (now - parseInt(timestamp) < oneHour)) {
            productsData = JSON.parse(cachedData);
            renderProducts(productsData);
            updatePagination();
            
            // Carregar dados frescos em segundo plano
            setTimeout(() => {
                loadProductsFromCSV();
            }, 1000);
        } else {
            // Se não houver cache válido, carregar do CSV
            loadProductsFromCSV();
        }
    } catch (e) {
        console.error('Erro ao tentar usar cache:', e);
        loadProductsFromCSV();
    }
});

// =============================================
// Sistema de Alertas (Escopo Global)
// =============================================
let priceAlerts = JSON.parse(localStorage.getItem('priceAlerts')) || [];

function renderRating(ratingValue, reviewCount) {
    const fullStars = Math.floor(ratingValue);
    const hasHalfStar = (ratingValue - fullStars) >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Estrelas cheias
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Meia estrela
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Estrelas vazias
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return `
        <div class="rating">
            ${starsHTML}
            <span>(${reviewCount})</span>
        </div>
    `;
}

function createAlert(product, currentPrice) {
    const targetPrice = parseFloat(prompt(`Defina o preço alvo para ${product} (atual: R$ ${currentPrice.toFixed(2)}):`));

    if (isNaN(targetPrice)) {
        alert('Preço inválido!');
        return;
    }

    const newAlert = {
        id: crypto.randomUUID(),
        product,
        targetPrice,
        date: new Date().toISOString()
    };

    priceAlerts.push(newAlert);
    localStorage.setItem('priceAlerts', JSON.stringify(priceAlerts));
    alert('Alerta criado com sucesso!');
}

function removeAlert(alertId) {
    priceAlerts = priceAlerts.filter(alert => alert.id !== alertId);
    localStorage.setItem('priceAlerts', JSON.stringify(priceAlerts));
}

// =============================================
// Funções Globais
// =============================================
window.toggleMoreGPU = function(brand) {
    const hiddenContainer = document.querySelector(`#hidden-gpus-${brand}`);
    const button = hiddenContainer.nextElementSibling;

    if (hiddenContainer.style.display === 'none') {
        hiddenContainer.style.display = 'block';
        button.innerHTML = 'Mostrar menos ↓';
    } else {
        hiddenContainer.style.display = 'none';
        button.innerHTML = 'Mostrar mais ↑';
    }
}