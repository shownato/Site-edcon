/* ==========================================================================
   EDCON CONTABILIDADE - INTERACTIVE LOGIC (main.js)
   Persona: Sênior Dev + Consultor Contábil Master
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. ANIMAÇÃO DE SCROLL NO HEADER
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger inicial

    // 2. MENU MOBILE
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fechar menu ao clicar em qualquer link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. SCROLL SPY (Link ativo na navegação)
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (correspondingNavLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                    correspondingNavLink.classList.add('active');
                } else {
                    correspondingNavLink.classList.remove('active');
                }
            }
        });
    });

    // 4. SIMULADOR DE MENSALIDADE E REGIME TRIBUTÁRIO (WOW Feature)
    const selectAtividade = document.getElementById('sim-atividade');
    const rangeFaturamento = document.getElementById('sim-faturamento');
    const valFaturamento = document.getElementById('val-faturamento');
    const rangeFuncionarios = document.getElementById('sim-funcionarios');
    const valFuncionarios = document.getElementById('val-funcionarios');
    const priceDisplay = document.getElementById('price-value-amount');
    const recTitle = document.getElementById('rec-title');
    const recDesc = document.getElementById('rec-desc');

    if (selectAtividade && rangeFaturamento && rangeFuncionarios) {
        const calcularOrcamento = () => {
            const atividade = selectAtividade.value;
            const faturamento = parseFloat(rangeFaturamento.value);
            const funcionarios = parseInt(rangeFuncionarios.value);

            // Atualiza labels visuais
            valFaturamento.textContent = faturamento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
            valFuncionarios.textContent = funcionarios === 0 ? 'Apenas Sócios' : `${funcionarios} Colaborador(es)`;

            // Lógica Contábil de Honorários
            let baseHonorario = 350;
            let custoFuncionario = 25;
            let fatorFaturamento = 0.001; // 0.1% do faturamento

            if (atividade === 'comercio') {
                baseHonorario = 420;
                custoFuncionario = 30;
                fatorFaturamento = 0.0012;
            } else if (atividade === 'industria') {
                baseHonorario = 550;
                custoFuncionario = 35;
                fatorFaturamento = 0.0015;
            }

            let valorFinal = baseHonorario + (funcionarios * custoFuncionario) + (faturamento * fatorFaturamento);
            
            // Teto e piso de honorários contábeis realistas
            if (valorFinal < baseHonorario) valorFinal = baseHonorario;
            if (valorFinal > 3500) valorFinal = 3500; // Limite do simulador online (acima disso requer proposta sob medida)

            priceDisplay.textContent = Math.round(valorFinal).toLocaleString('pt-BR');

            // Diagnóstico Contábil de Regime Tributário (Consultoria Master)
            let sugestaoRegime = '';
            let justificativa = '';

            if (faturamento <= 6750) {
                sugestaoRegime = 'MEI (Microempreendedor Individual)';
                justificativa = 'Indicado para faturamento anual de até R$ 81.000. Oferece a menor carga tributária e tributação simplificada com taxa fixa mensal (DAS-MEI).';
            } else if (faturamento <= 30000) {
                sugestaoRegime = 'Simples Nacional';
                justificativa = `Recomendado para faturamento de até R$ 360 mil/ano (Microempresa). Alíquota unificada de impostos de fácil gestão. `;
                if (atividade === 'servicos') {
                    justificativa += 'Atenção ao **Fator R**: se sua folha de salários for superior a 28% do faturamento, podemos enquadrá-lo no Anexo III (alíquota iniciando em 6% em vez de 15,5%).';
                }
            } else if (faturamento <= 150000) {
                sugestaoRegime = 'Simples Nacional ou Lucro Presumido';
                justificativa = 'Para empresas com faturamento médio mensal de R$ 30k a R$ 150k. O Simples Nacional pode sofrer com alíquotas progressivas elevadas. Uma simulação detalhada entre Simples e Lucro Presumido (presunção de 32% para serviços e 8% para comércio) é fundamental para decidir.';
            } else {
                sugestaoRegime = 'Lucro Real ou Lucro Presumido';
                justificativa = 'Com faturamento superior a R$ 150 mil mensais, a análise tributária deve ser minuciosa. Se sua margem de lucro for baixa ou tiver muitas despesas dedutíveis (créditos de PIS/COFINS, depreciação), o **Lucro Real** pode ser a opção mais barata e segura.';
            }

            recTitle.textContent = `Regime Sugerido: ${sugestaoRegime}`;
            recDesc.textContent = justificativa;
        };

        // Event listeners para recalcular ao alterar controles
        selectAtividade.addEventListener('change', calcularOrcamento);
        rangeFaturamento.addEventListener('input', calcularOrcamento);
        rangeFuncionarios.addEventListener('input', calcularOrcamento);

        // Executar primeiro cálculo
        calcularOrcamento();
    }

    // 5. FAQ ACCORDION ANIMADO
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const faqItem = header.parentElement;
            const faqBody = faqItem.querySelector('.faq-body');
            const isActive = faqItem.classList.contains('active');

            // Fechar todos os outros FAQs abertos
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-body').style.maxHeight = '0';
            });

            if (!isActive) {
                faqItem.classList.add('active');
                // Define max-height dinamicamente baseado no scrollHeight real do conteúdo interno
                faqBody.style.maxHeight = faqBody.scrollHeight + 'px';
            }
        });
    });

    // 6. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO (MOCK)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !phone || !message) {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            // Exibir animação de sucesso no botão
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Enviando... <i class="fas fa-spinner fa-spin"></i>';

            setTimeout(() => {
                submitBtn.innerHTML = 'Proposta Solicitada com Sucesso! <i class="fas fa-check"></i>';
                submitBtn.style.backgroundColor = '#10b981'; // Verde Esmeralda
                
                // Limpar campos
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // 7. ANIMAÇÕES DE SCROLL SUAVE (Entrada de Elementos)
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Adiciona classe de animação aos blocos principais e observa
    const animatedElements = document.querySelectorAll('.service-card, .simulator-box, .about-image, .about-content, .faq-item, .contact-info, .contact-form-box');
    
    // Adicionar estilos CSS temporários de animação via JS para não poluir o CSS se JS falhar
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .service-card, .simulator-box, .about-image, .about-content, .faq-item, .contact-info, .contact-form-box {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .fade-in-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleSheet);

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });
});
