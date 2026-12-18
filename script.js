(() => {
    // Menú móvil. La animación y la visibilidad dependen de aria-expanded en el CSS.
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('nav-links');
    const abrirMenu = (abierto) => menuBtn.setAttribute('aria-expanded', String(abierto));

    menuBtn.addEventListener('click', () => abrirMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => {
        if (e.target.closest('a')) abrirMenu(false);
    });

    // Submenú «Legal»: con el mouse se abre por CSS; con teclado o toque, por el botón.
    const legalBtn = document.getElementById('legal-btn');
    const abrirLegal = (abierto) => legalBtn.setAttribute('aria-expanded', String(abierto));
    legalBtn.addEventListener('click', () => abrirLegal(legalBtn.getAttribute('aria-expanded') !== 'true'));
    legalBtn.parentElement.addEventListener('focusout', (e) => {
        if (!legalBtn.parentElement.contains(e.relatedTarget)) abrirLegal(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        for (const btn of [legalBtn, menuBtn]) {
            if (btn.getAttribute('aria-expanded') === 'true') {
                btn.setAttribute('aria-expanded', 'false');
                btn.focus();
                return;
            }
        }
    });

    // Pestañas de escenarios: patrón «tabs» de ARIA, con flechas, Inicio y Fin.
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const elegir = (tab) => {
        for (const t of tabs) {
            const activa = t === tab;
            t.setAttribute('aria-selected', String(activa));
            t.tabIndex = activa ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !activa;
        }
    };
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
            elegir(tab);
            // En el celular la ficha queda debajo de la lista: llevar a la persona hasta ahí.
            const ficha = document.getElementById(tab.getAttribute('aria-controls'));
            if (ficha.getBoundingClientRect().top > window.innerHeight * 0.6) ficha.scrollIntoView();
        });
        tab.addEventListener('keydown', (e) => {
            const destino = {
                ArrowDown: (i + 1) % tabs.length,
                ArrowRight: (i + 1) % tabs.length,
                ArrowUp: (i - 1 + tabs.length) % tabs.length,
                ArrowLeft: (i - 1 + tabs.length) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
            }[e.key];
            if (destino === undefined) return;
            e.preventDefault();
            elegir(tabs[destino]);
            tabs[destino].focus();
        });
    });

    const navbar = document.getElementById('main-navbar');
    const alDesplazar = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', alDesplazar, { passive: true });
    alDesplazar();
})();
