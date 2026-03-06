// 汉堡菜单交互
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const navItems = document.querySelectorAll('.nav-links a');
const pages = document.querySelectorAll('.page');

// 汉堡菜单切换
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// 平滑滚动到对应的页面
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // 移除所有链接的active类
        navItems.forEach(link => link.classList.remove('active'));
        // 为当前点击的链接添加active类
        item.classList.add('active');
        
        // 获取目标页面的ID
        const targetId = item.getAttribute('href');
        const targetPage = document.querySelector(targetId);
        
        // 平滑滚动到目标页面
        window.scrollTo({
            top: targetPage.offsetTop - 80,
            behavior: 'smooth'
        });
        
        // 如果是移动端，点击链接后关闭菜单
        if (window.innerWidth <= 768) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// 监听滚动事件，更新导航栏的激活状态和页面激活状态
window.addEventListener('scroll', () => {
    // 导航栏滚动效果
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // 更新页面激活状态
    pages.forEach(page => {
        const pageTop = page.offsetTop;
        const pageHeight = page.offsetHeight;
        
        if (window.scrollY >= pageTop - 100 && window.scrollY < pageTop + pageHeight - 100) {
            page.classList.add('active');
            
            // 更新导航链接的激活状态
            const pageId = page.getAttribute('id');
            navItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${pageId}`) {
                    link.classList.add('active');
                }
            });
        } else {
            page.classList.remove('active');
        }
    });
});

// 窗口大小变化时的处理
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// 页面加载完成后初始化
window.addEventListener('load', () => {
    // 触发一次滚动事件，确保初始状态正确
    window.dispatchEvent(new Event('scroll'));
});