document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    if (header && main) {
        const headerHeight = header.offsetHeight;
        main.style.paddingTop = `${headerHeight}px`;
    }
    // Listas de GPUs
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


    function generateGPUList(gpuList, brand) {
        const visibleCount = 5; // Número de GPUs visíveis inicialmente
        const reversedList = [...gpuList].reverse(); // Cria uma cópia do array e inverte a ordem
        const hiddenGPUs = reversedList.slice(visibleCount);
    
        const visibleHTML = reversedList.slice(0, visibleCount).map(gpu => `
            <label class="gpu-item"><input type="checkbox" name="gpu" value="${gpu.toLowerCase()}"> ${gpu}</label>
        `).join('');
    
        const hiddenHTML = hiddenGPUs.map(gpu => `
            <label class="gpu-item hidden-gpu" style="display:none;"><input type="checkbox" name="gpu" value="${gpu.toLowerCase()}"> ${gpu}</label>
        `).join('');
    
        const showMoreButton = hiddenGPUs.length > 0 ? `
            <button class="show-more" onclick="toggleMore('${brand}')">Mostrar mais ↑</button>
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
// Pré-renderize as listas
const gpuLists = {
    nvidia: generateGPUList(nvidiaGPUs, 'nvidia'),
    amd: generateGPUList(amdGPUs, 'amd'),
    intel: generateGPUList(intelGPUs, 'intel')
};

function generateDynamicFilters(selectedType) {
    switch (selectedType) {
        case 'gpu':
            dynamicFiltersContainer.innerHTML = `
                ${gpuLists.nvidia}
                ${gpuLists.amd}
                ${gpuLists.intel}
            `;
            break;
        // ... outros casos
    }
}
    // Função global para alternar entre "Mostrar mais" e "Mostrar menos"
    window.toggleMore = function(brand) {
        const hiddenContainer = document.querySelector(`#hidden-gpus-${brand}`);
        const button = hiddenContainer.nextElementSibling; // Agora o botão está após o container oculto
    
        if (hiddenContainer.style.display === 'none') {
            hiddenContainer.style.display = 'block'; // Exibe as GPUs ocultas
            button.innerHTML = 'Mostrar menos ↓';
        } else {
            hiddenContainer.style.display = 'none'; // Oculta as GPUs novamente
            button.innerHTML = 'Mostrar mais ↑';
        }
    }
    

    // Função para gerar filtros dinâmicos com base no componente selecionado
    function generateDynamicFilters(selectedType) {
        const dynamicFiltersContainer = document.getElementById('dynamic-filters');
        dynamicFiltersContainer.innerHTML = ''; // Limpa os filtros anteriores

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
                        <label><input type="checkbox" name="cpu" value="i3"> Intel i3</label><br>
                        <label><input type="checkbox" name="cpu" value="i5"> Intel i5</label><br>
                        <label><input type="checkbox" name="cpu" value="i7"> Intel i7</label><br>
                        <label><input type="checkbox" name="cpu" value="ryzen 5"> Ryzen 5</label><br>
                        <label><input type="checkbox" name="cpu" value="ryzen 7"> Ryzen 7</label><br>
                    </div>
                `;
                break;

            case 'ram':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Tipo de RAM</h3>
                        <label><input type="checkbox" name="ram-type" value="ddr3"> DDR3</label><br>
                        <label><input type="checkbox" name="ram-type" value="ddr4"> DDR4</label><br>
                        <label><input type="checkbox" name="ram-type" value="ddr5"> DDR5</label><br>
                    </div>
                    <div class="filter-group">
                        <h3>Quantidade de Memória</h3>
                        <label><input type="checkbox" name="ram-size" value="8"> 8 GB</label><br>
                        <label><input type="checkbox" name="ram-size" value="16"> 16 GB</label><br>
                        <label><input type="checkbox" name="ram-size" value="24"> 24 GB</label><br>
                        <label><input type="checkbox" name="ram-size" value="32"> 32 GB</label><br>
                    </div>
                    <div class="filter-group">
                        <h3>Número de Sticks</h3>
                        <label><input type="checkbox" name="ram-sticks" value="1"> 1 Stick</label><br>
                        <label><input type="checkbox" name="ram-sticks" value="2"> 2 Sticks</label><br>
                        <label><input type="checkbox" name="ram-sticks" value="4"> 4 Sticks</label><br>
                    </div>
                `;
                break;

            case 'fonte':
                dynamicFiltersContainer.innerHTML = `
                    <div class="filter-group">
                        <h3>Potência da Fonte</h3>
                        <label><input type="checkbox" name="fonte-watts" value="200"> Até 200W</label><br>
                        <label><input type="checkbox" name="fonte-watts" value="300"> 200W a 300W</label><br>
                        <label><input type="checkbox" name="fonte-watts" value="500"> 300W a 500W</label><br>
                        <label><input type="checkbox" name="fonte-watts" value="750"> 500W a 750W</label><br>
                        <label><input type="checkbox" name="fonte-watts" value="1000"> 750W a 1000W</label><br>
                        <label><input type="checkbox" name="fonte-watts" value="1200"> 1000W a 1200W</label><br>
                    </div>
                `;
                break;

            default:
                dynamicFiltersContainer.innerHTML = ''; // Caso nenhum componente seja selecionado
                break;
        }
    }

    // Configura o evento do dropdown
    const dropdown = document.getElementById('component-dropdown');
    dropdown.addEventListener('change', () => {
        generateDynamicFilters(dropdown.value);
    });

    // Inicializa os filtros ao carregar a página
    generateDynamicFilters(dropdown.value);

    // Elementos do DOM
    const filterCheckboxes = document.querySelectorAll('input[name="store"]');
    const sortSelect = document.getElementById('sort-select');
    const partsContainer = document.getElementById('parts-container');
    const searchInput = document.getElementById('search-input');
    const currentPageElement = document.getElementById('current-page');
    const totalPagesElement = document.getElementById('total-pages');
    const prevPageButton = document.getElementById('prev-page');
    const nextPageButton = document.getElementById('next-page');
    

    // Variáveis globais
    let currentPage = 1;
    const itemsPerPage = 30;
    let allProducts = [];
    const productModal = document.getElementById('product-modal');

    // Inicialização
    function initializeProducts() {
        allProducts = Array.from(partsContainer.children).map(product => {
            const priceElement = product.querySelector('.price');
            const priceText = priceElement.textContent;

            // Extrai o valor numérico mantendo a formatação brasileira
            const rawPrice = parseFloat(
                priceText.replace('R$ ', '')
                         .replace(/\./g, '')
                         .replace(',', '.')
            );

            return {
                element: product.cloneNode(true),
                store: product.dataset.store,
                type: product.dataset.type,
                price: rawPrice,
                formattedPrice: priceText, // Mantém a formatação original
                name: product.querySelector('h3').textContent.toLowerCase()
            };
        });
        updateDisplay();
    }

    // Renderiza os produtos na página
    function renderProducts(products) {
        partsContainer.innerHTML = '';
        products.forEach(product => {
            const clone = product.element.cloneNode(true);
            // Garante a formatação correta do preço
            const formattedPrice = isNaN(product.price) ? 'Indisponível' : `R$ ${parseFloat(product.price).toFixed(2).replace('.', ',')}`;
            clone.querySelector('.price').textContent = formattedPrice;
            partsContainer.appendChild(clone);
        });
    }

    // Reanexa os eventos aos produtos
    function reattachEvents() {
        document.querySelectorAll('.part-card').forEach(card => {
            // scripts.js (função reattachEvents)
            card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('compare-btn')) {
                const productName = card.querySelector('h3').textContent; // Captura o nome do produto
                const encodedName = encodeURIComponent(productName); // Codifica o nome para URL
                window.location.href = `product_detail.html?product=${encodedName}`;
                }
            });
        });
    }

    let searchTimeout;

searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        currentPage = 1;
        updateDisplay();
    }, 300);
});
    // Atualiza a exibição com base nos filtros e na paginação
    function updateDisplay() {
        const selectedType = dropdown.value.toLowerCase(); // Obtém o tipo selecionado no dropdown
        const searchTerm = searchInput.value.toLowerCase();
        const sortOrder = sortSelect.value;
        const typeOptions = {};
        const cards = document.querySelectorAll('.part-card');
        
        cards.forEach(card => {
            const menu = card.getAttribute('data-menu');
            const type = card.getAttribute('data-type');
            
            if (!typeOptions[menu]) {
                typeOptions[menu] = [];
            }
            if (!typeOptions[menu].includes(type)) {
                typeOptions[menu].push(type);
            }
        });
        
        // Agora podemos usar typeOptions para preencher nossos dropdowns
        initializeDropdowns(typeOptions);
        
        // Filtra os produtos com base no tipo selecionado
        let filtered = allProducts.filter(product =>
            (selectedType === "" || product.type.toLowerCase() === selectedType)
        );
    
        // Filtra os produtos com base nos termos da barra de pesquisa (todos os termos devem estar presentes)
        if (searchTerm) {
            const searchTerms = searchTerm.split(' ');
            filtered = filtered.filter(product =>
                searchTerms.every(term => product.name.includes(term))
            );
        }
    
        // Filtra os produtos com base nos filtros dinâmicos (cada checkbox é uma pesquisa única)
        const dynamicFiltersContainer = document.getElementById('dynamic-filters');
        const checkboxes = dynamicFiltersContainer.querySelectorAll('input[type="checkbox"]:checked');
        if (checkboxes.length > 0) {
            const selectedValues = Array.from(checkboxes).map(checkbox => checkbox.value.toLowerCase());
            const combinedResults = new Set(); // Usamos um Set para evitar duplicação
    
            selectedValues.forEach(value => {
                const results = filtered.filter(product =>
                    product.name.includes(value)
                );
                results.forEach(product => combinedResults.add(product));
            });
    
            filtered = Array.from(combinedResults);
        }
    
        // Filtra os produtos com base nas lojas selecionadas
        const storeCheckboxes = document.querySelectorAll('input[name="store"]:checked');
        if (storeCheckboxes.length > 0) {
            const selectedStores = Array.from(storeCheckboxes).map(checkbox => checkbox.value.toLowerCase());
            filtered = filtered.filter(product =>
                selectedStores.includes(product.store.toLowerCase())
            );
        }
    
        // Ordenação
        const sorted = [...filtered].sort((a, b) => {
            if (isNaN(a.price) && isNaN(b.price)) return 0; // Ambos NaN
            if (isNaN(a.price)) return 1; // a é NaN, b não é
            if (isNaN(b.price)) return -1; // b é NaN, a não é
            return sortOrder === 'price_asc' ? a.price - b.price : b.price - a.price;
        });
    
        // Paginação
        const totalPages = Math.ceil(sorted.length / itemsPerPage);
        const paginated = getPaginatedItems(sorted, currentPage);
    
        // Atualização do DOM
        renderProducts(paginated);
        updatePaginationControls(totalPages);
        reattachEvents();
    }
    // Configura os eventos das checkboxes
    function setupCheckboxEvents() {
        const dynamicFiltersContainer = document.getElementById('dynamic-filters');
        const checkboxes = dynamicFiltersContainer.querySelectorAll('input[type="checkbox"]');

        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                // Atualiza a exibição
                currentPage = 1;
                updateDisplay();
            });
        });
    }

    // Gera os filtros dinâmicos com base no componente selecionado
    function generateDynamicFilters(selectedType) {
        const dynamicFiltersContainer = document.getElementById('dynamic-filters');
        dynamicFiltersContainer.innerHTML = ''; // Limpa os filtros anteriores

        switch (selectedType) {
        case 'gpu':
            dynamicFiltersContainer.innerHTML = `
                <div class="filter-group">
                    <h3>GPUs NVIDIA</h3>
                    ${generateGPUList(nvidiaGPUs, 'nvidia')}
                </div>
                <div class="filter-group">
                    <h3>GPUs AMD</h3>
                    ${generateGPUList(amdGPUs, 'amd')}
                </div>
                <div class="filter-group">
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
                        <label><input type="checkbox" name="cpu" value="i7"> Intel i9<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 5"> Ryzen 3<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 5"> Ryzen 5<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 7"> Ryzen 7<br></label>
                        <label><input type="checkbox" name="cpu" value="ryzen 7"> Ryzen 9<br></label>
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
                        <h3>Tipo de RAM</h3>
                        <label><input type="checkbox" name="ram-type" value="AM3"> AM3<br></label>
                        <label><input type="checkbox" name="ram-type" value="AM4"> AM4<br></label>
                        <label><input type="checkbox" name="ram-type" value="AM5"> AM5<br></label>
                    </div>
                `;
                break;

            default:
                // Caso nenhum componente seja selecionado, não exibe filtros dinâmicos
                dynamicFiltersContainer.innerHTML = '';
                break;
        }

        // Configura os eventos das checkboxes
        setupCheckboxEvents();
    }
    function toggleMore(brand) {
        const hiddenCheckboxes = document.querySelectorAll(`.filter-group[data-brand="${brand}"] input[type="checkbox"]:not(:checked)`);
        hiddenCheckboxes.forEach(checkbox => checkbox.parentElement.style.display = checkbox.parentElement.style.display === 'none' ? '' : 'none');
    }
    // Filtra os produtos com base no componente selecionado no dropdown
    function filterByComponent() {
        const dropdown = document.getElementById('component-dropdown');
        const selectedType = dropdown.value;

        // Gera os filtros dinâmicos com base no componente selecionado
        generateDynamicFilters(selectedType);

        // Atualiza a exibição com base no tipo selecionado
        currentPage = 1;
        updateDisplay();
    }

    // Funções auxiliares
    function getSelectedValues(name) {
        return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(cb => cb.value.toLowerCase());
    }

    function getPaginatedItems(items, page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return items.slice(start, end);
    }

    function updatePaginationControls(totalPages) {
        currentPageElement.textContent = currentPage;
        totalPagesElement.textContent = totalPages;
        prevPageButton.disabled = currentPage === 1;
        nextPageButton.disabled = currentPage === totalPages;
    }

    // Controles de Paginação
    prevPageButton.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            updateDisplay();
        }
    });

    nextPageButton.addEventListener('click', () => {
        const totalPages = parseInt(totalPagesElement.textContent);
        if (currentPage < totalPages) {
            currentPage++;
            updateDisplay();
        }
    });

    // Inicialização
    filterCheckboxes.forEach(checkbox => checkbox.checked = false);
    filterCheckboxes.forEach(cb => cb.addEventListener('change', () => {
        currentPage = 1;
        updateDisplay();
    }));
    sortSelect.addEventListener('change', updateDisplay);
    searchInput.addEventListener('input', () => {
        currentPage = 1;
        updateDisplay();
    });

    // Configura o evento do dropdown
    dropdown.addEventListener('change', filterByComponent);

    initializeProducts();
});

// Sistema de Alertas (mantido fora do DOMContentLoaded para escopo global)
let priceAlerts = JSON.parse(localStorage.getItem('priceAlerts')) || [];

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

// Mostrar modal com detalhes


function initializeDropdowns(typeOptions) {
    const menuSelect = document.getElementById('menu-dropdown');
    
    // Adicionar as opções de menu
    Object.keys(typeOptions).forEach(menu => {
        const option = document.createElement('option');
        option.value = menu;
        option.textContent = menu.replace(/_/g, ' ').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        menuSelect.appendChild(option);
    });
    
    // Configurar o event listener para o dropdown de menu
    menuSelect.addEventListener('change', () => updateTypeDropdown(typeOptions));
}

function updateTypeDropdown(typeOptions) {
    const menuSelect = document.getElementById('menu-dropdown');
    const typeSelect = document.getElementById('type-dropdown');
    const selectedMenu = menuSelect.value;
    
    // Limpar as opções atuais
    typeSelect.innerHTML = '<option value="">TODOS OS TIPOS</option>';
    
    // Adicionar novas opções baseadas no menu selecionado
    if (selectedMenu && typeOptions[selectedMenu]) {
        typeOptions[selectedMenu].forEach(type => {
            const option = document.createElement('option');
            option.value = type;
            option.textContent = type.replace(/_/g, ' ').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            typeSelect.appendChild(option);
        });
    }
    
    filterProducts();
}
function showProductModal(productData) {
    const productName = productData.element.querySelector('h3').textContent;

    // Busca todas as ofertas para este produto
    const offers = allProducts.filter(p =>
        p.name === productName
    ).map(p => ({
        store: p.store,
        price: `R$ ${parseFloat(p.price).toFixed(2).replace('.', ',')}`
    }));

    // Preenche o modal
    document.getElementById('modal-product-name').textContent = productName;
    document.getElementById('modal-product-image').src = productData.element.querySelector('img').src;
    document.getElementById('modal-product-price').textContent = `Preço Atual: ${productData.element.querySelector('.price').textContent}`;

    // Preenche comparação
    const comparisonResults = document.getElementById('comparison-results');
    comparisonResults.innerHTML = offers.map(offer => `
        <div class="offer-item">
            <span>${offer.store}</span>
            <span class="offer-price">${offer.price}</span>
        </div>
    `).join('');

    productModal.style.display = 'flex';
}

// Fechar modal
document.querySelector('.close-modal').addEventListener('click', () => {
    productModal.style.display = 'none';
});
