(function(){
    const SELECTOR = '.window';
    const HANDLE = '.window__head';
    const BREAKPOINT = 700; 
  
    const layout = document.querySelector('.layout');
    if(!layout) return;
    const windows = Array.from(document.querySelectorAll(SELECTOR));
    const parentRectInitial = layout.getBoundingClientRect();
    const initialFrames = windows.map((win)=>{
      const r = win.getBoundingClientRect();
      return {
        win,
        width: r.width,
        height: r.height,
        left: r.left - parentRectInitial.left + layout.scrollLeft,
        top: r.top - parentRectInitial.top + layout.scrollTop
      };
    });
    

    let maxBottom = 0;
    function applyPositions(){
      maxBottom = 0;
      const isMobile = window.innerWidth <= BREAKPOINT;
      const availableWidth = layout.clientWidth;
      let flowTop = 0;
      initialFrames.forEach(({win,width,height,left,top})=>{
        const head = win.querySelector('.window__head');
        const isMin = win.classList.contains('minimized');
        if(isMobile){
          win.classList.add('draggable');
          const targetWidth = Math.max(280, availableWidth);
          win.style.width = targetWidth + 'px';
          let targetHeight;
          if(isMin){
            const headH = head ? head.offsetHeight : 32;
            targetHeight = headH;
          } else {
            const prevH = win.style.height; 
            win.style.height = 'auto';
            targetHeight = win.offsetHeight;
            win.style.height = prevH;
          }
          win.style.height = targetHeight + 'px';
          win.style.left = '0px';
          win.style.top = flowTop + 'px';
          flowTop += targetHeight + 12;
          const bottom = flowTop;
          if(bottom > maxBottom) maxBottom = bottom;
          win.__currentTop = flowTop - targetHeight - 12;
        } else {

          win.classList.add('draggable');
          win.style.width = width + 'px';
          if(isMin && head){
            win.style.height = head.offsetHeight + 'px';
          } else {
            win.style.height = 'auto';
          }
          win.style.left = left + 'px';
          win.style.top = top + 'px';
          const measuredHeight = (isMin && head) ? head.offsetHeight : win.offsetHeight;
          const bottom = top + measuredHeight;
          if(bottom > maxBottom) maxBottom = bottom;
        }
  

      if(!win.__controlsBound){
        const ctrl = win.querySelector('.window__controls [data-action="minmax"]');
        if(ctrl){
          const original = {height: height};
          ctrl.addEventListener('click', ()=>{
            const willMinimize = !win.classList.contains('minimized');
            if(willMinimize){
              if(head){ head.classList.remove('hidden'); }
              win.classList.add('minimized');
              const headH = head ? head.offsetHeight : 32;
              win.style.height = headH + 'px';
            } else {
              win.classList.remove('minimized');
              win.style.height = 'auto';
            }
            setTimeout(() => {
              if(window.innerWidth <= BREAKPOINT){
                const currentIndex = initialFrames.findIndex(frame => frame.win === win);
                let flowTop = win.__currentTop || 0;
                for(let i = currentIndex + 1; i < initialFrames.length; i++){
                  const nextWin = initialFrames[i].win;
                  const nextHead = nextWin.querySelector('.window__head');
                  const nextIsMin = nextWin.classList.contains('minimized');
                  
                  let nextHeight;
                  if(nextIsMin){
                    const headH = nextHead ? nextHead.offsetHeight : 32;
                    nextHeight = headH;
                  } else {
                    const prevH = nextWin.style.height;
                    nextWin.style.height = 'auto';
                    nextHeight = nextWin.offsetHeight;
                    nextWin.style.height = prevH;
                  }
                  
                  flowTop += nextHeight + 12;
                  nextWin.style.top = flowTop + 'px';
                  nextWin.__currentTop = flowTop;
                }
              }
              applyPositions();
            }, 10);
          });
        }
        win.__controlsBound = true;
      }
      });
  
      layout.style.minHeight = Math.ceil(maxBottom + 40) + 'px';
    }
    applyPositions();
  
    const dict = {
      ru: {
        title_app: 'MYRESUME',
        name: 'ЕВА',
        role_title: 'Middle Full‑stack Developer',
        experience_title: 'ОПЫТ',
        educ_title: 'ОБУЧЕНИЕ',
        skills_title: 'НАВЫКИ',
        activities_title: 'АКТИВНОСТИ',
        contacts: 'КОНТАКТЫ',
        experience_head: 'experience',
        exp_role: 'Middle Full‑stack Developer',
        exp_current: 'Октябрь 2023 — наст. время: руковожу небольшой командой разработчиков; бэкенд/фронтенд, поддержка и развитие софта для проектировщиков, фикса багов.',
        exp_bimup: 'Октябрь 2023 — наст. время (Bimup): плагины для Autodesk Revit, доработка RCM, интеграции с ELMA365,разработка: VPN‑менеджер и телеметрия, Telegram‑боты для ELMA365. Разработка апи',
        exp_qastudio: 'Январь 2023 — Октябрь 2023 (QA Studio): Telegram‑боты, админки на Flask, парсинг данных, проектирование БД и сложные SQL‑запросы.',
        exp_teacher: 'Май 2023 — Июль 2023: преподаватель программирования (Python, Pascal, Java, Scratch, JS).',
        act_p1: 'Участвую в хакатонах и конкурсах по программированию. Разрабатываю проекты для университета и участвую в студенческих IT-мероприятиях.',
        act_p2: 'В университете активно участвую в технических проектах и помогаю с разработкой веб-приложений для различных мероприятий.',
        act_p3: 'Также участие в проекте «Наукометрия», который был внедрен в экосистем вуза и используется: парсинг данных с помощью Selenium, страницы для отображения данных из БД на Яндекс.Картах, аналитика данных, сложные SQL‑запросы.',
        edu_desc1: 'Финансовый университет при Правительстве РФ, Прикладная информатика',
        edu_masters_faculty: 'Финансовый университет при Правительстве РФ, Программирование интеллектуальных роботов',
        skill_js: 'JavaScript',
        skill_py: 'Python',
        skill_re: 'React',
        skill_html: 'HTML',
        skill_css: 'CSS',
        skill_node: 'Node.js'
      },
      en: {
        title_app: 'MYRESUME',
        name: 'EVA',
        role_title: 'Middle Full‑stack Developer',
        experience_title: 'EXPERIENCE',
        educ_title: 'EDUCATION',
        skills_title: 'SKILLS',
        activities_title: 'ACTIVITIES',
        contacts: 'CONTACTS',
        experience_head: 'experience',
        exp_role: 'Middle Full‑stack Developer',
        exp_current: 'October 2023 — present: leading a small dev team; backend/frontend, supporting and developing software for designers, bug fixing.',
        exp_bimup: 'October 2023 — present (Bimup): plugins for Autodesk Revit, RCM enhancements, ELMA365 integrations; development of a VPN manager and telemetry, Telegram bots for ELMA365. API development.',
        exp_qastudio: 'Jan 2023 — Oct 2023 (QA Studio): Telegram bots, Flask admin panels, data parsing, DB design and complex SQL queries.',
        exp_teacher: 'May 2023 — Jul 2023: programming teacher (Python, Pascal, Java, Scratch, JS).',
        act_p1: 'I take part in hackathons and programming contests. I create university projects and join student IT events.',
        act_p2: 'At the university I actively participate in technical projects and help develop web apps for various events.',
        act_p3: 'Also contributed to the “Scientometrics” project, which was deployed in the university ecosystem and is in use: Selenium-based data scraping, pages to display DB data on Yandex Maps, data analysis, complex SQL queries.',
        edu_desc1: 'Financial University under the Government of the Russian Federation, Applied Informatics',
        edu_masters_faculty: 'Financial University under the Government of the Russian Federation, Programming of Intelligent Robots',
        skill_js: 'JavaScript',
        skill_py: 'Python',
        skill_re: 'React',
        skill_html: 'HTML',
        skill_css: 'CSS',
        skill_node: 'Node.js'
      }
    };
  
    let currentLang = localStorage.getItem('lang') || 'ru';
    const langBtn = document.getElementById('lang-toggle');
    function applyLang(){
      const t = dict[currentLang];
      document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key = el.getAttribute('data-i18n');
        if(t[key]) el.textContent = t[key];
      });
      if(langBtn){ langBtn.textContent = currentLang === 'ru' ? 'EN' : 'RU'; }
    }
    applyLang();
    if(langBtn){
      langBtn.addEventListener('click', ()=>{
        currentLang = currentLang === 'ru' ? 'en' : 'ru';
        localStorage.setItem('lang', currentLang);
        applyLang();
      });
    }

    let zCounter = 10;
    function bringToFront(el){
      zCounter += 1;
      el.style.zIndex = String(zCounter);
    }
  

    windows.forEach((win)=>{
      const handleCandidate = win.querySelector(HANDLE);
      const handle = (handleCandidate && handleCandidate.offsetParent !== null) ? handleCandidate : win;
      let startX = 0, startY = 0;
      let originLeft = 0, originTop = 0;
      let dragging = false;

      function onPointerDown(e){
        if(e.pointerType === 'mouse' && e.button !== undefined && e.button !== 0) return; 
        dragging = true;
        bringToFront(win);
        win.classList.add('dragging');
        startX = e.clientX;
        startY = e.clientY;
        originLeft = parseFloat(win.style.left) || 0;
        originTop  = parseFloat(win.style.top) || 0;
        window.addEventListener('pointermove', onPointerMove, {passive:false});
        window.addEventListener('pointerup', onPointerUp, {passive:false});
        window.addEventListener('pointercancel', onPointerUp, {passive:false});
      }

      function onPointerMove(e){
        if(!dragging) return;
        if(e.cancelable) e.preventDefault();
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        let nextLeft = originLeft + dx;
        let nextTop  = originTop + dy;

        const maxLeft = Math.max(0, layout.clientWidth - win.offsetWidth);
        const maxTop  = Math.max(0, layout.scrollHeight - win.offsetHeight);
        nextLeft = Math.max(0, Math.min(maxLeft, nextLeft));
        nextTop  = Math.max(0, Math.min(maxTop, nextTop));

        win.style.left = nextLeft + 'px';
        win.style.top  = nextTop + 'px';
      }

      function onPointerUp(){
        dragging = false;
        win.classList.remove('dragging');
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      }

      handle.style.touchAction = 'none';
      if(handle === win){
        win.style.cursor = 'move';
      }
      handle.addEventListener('pointerdown', onPointerDown, {passive:false});
      win.addEventListener('pointerdown', ()=>bringToFront(win), {passive:false});
    });

    function toggleMinMax(win){
      const head = win.querySelector('.window__head');
      const isMin = win.classList.contains('minimized');
      if(isMin){
        win.classList.remove('minimized');
        win.style.height = 'auto';
      } else {
        if(head){ head.classList.remove('hidden'); }
        win.classList.add('minimized');
        const headH = head ? head.offsetHeight : 32;
        win.style.height = headH + 'px';
      }
      setTimeout(()=>applyPositions(), 0);
    }

    const minmaxSelector = '.window__controls [data-action="minmax"]';
    document.addEventListener('pointerup', (e)=>{
      const btn = e.target.closest(minmaxSelector);
      if(!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const win = btn.closest('.window');
      if(win) toggleMinMax(win);
    }, {passive:false});

    document.addEventListener('click', (e)=>{
      const btn = e.target.closest(minmaxSelector);
      if(!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const win = btn.closest('.window');
      if(win) toggleMinMax(win);
    }, {passive:false});
  
    window.addEventListener('resize', ()=>{
      applyPositions();
    });
  })();
  
  