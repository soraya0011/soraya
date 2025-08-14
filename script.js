// ฟังก์ชันสำหรับสลับหน้า
function showPage(pageNumber) {
    // ซ่อนหน้าทั้งหมด
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // ลบ class active จากปุ่มทั้งหมด
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // แสดงหน้าที่เลือก
    document.getElementById('page' + pageNumber).classList.add('active');
    
    // เพิ่ม class active ให้ปุ่มที่เลือก
    buttons[pageNumber - 1].classList.add('active');

    // เลื่อนไปด้านบนของหน้า
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// เอฟเฟกต์เมื่อโหลดหน้าเว็บ
window.addEventListener('load', function() {
    // เอฟเฟกต์การโหลดสำหรับการ์ด
    const cards = document.querySelectorAll('.card, .attraction-card, .interest-item');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// เพิ่มเอฟเฟกต์ hover สำหรับปุ่ม navigation
const navButtons = document.querySelectorAll('.nav-btn');
navButtons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        }
    });
    
    btn.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// เพิ่ม parallax effect สำหรับ header
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    if (header) {
        header.style.transform = 'translateY(' + scrolled * 0.5 + 'px)';
    }
});

// เพิ่มเอฟเฟกต์ typing สำหรับข้อความในส่วน hero
function typeWriter(element, text, speed = 50) {
    let i = 0;
    const originalText = text;
    element.innerHTML = '';
    
    function typing() {
        if (i < originalText.length) {
            element.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// เพิ่มเอฟเฟกต์เมื่อมีการคลิกที่การ์ด
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card, .attraction-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // เพิ่มเอฟเฟกต์ pulse
            this.style.animation = 'pulse 0.6s';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });
});

// เพิ่ม CSS animation สำหรับ pulse effect
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// ฟังก์ชันสำหรับ smooth scroll เมื่อคลิกลิงก์ภายใน
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// เพิ่มเอฟเฟกต์ fade in เมื่อ scroll
function fadeInOnScroll() {
    const elements = document.querySelectorAll('.card, .attraction-card, .interest-item');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// เรียกใช้ fade in effect เมื่อ scroll
window.addEventListener('scroll', fadeInOnScroll);

// เพิ่มการตรวจสอบ responsive
function checkResponsive() {
    const isMobile = window.innerWidth <= 768;
    const navButtons = document.querySelectorAll('.nav-btn');
    
    if (isMobile) {
        navButtons.forEach(btn => {
            btn.style.fontSize = '14px';
            btn.style.padding = '10px 15px';
        });
    } else {
        navButtons.forEach(btn => {
            btn.style.fontSize = '16px';
            btn.style.padding = '12px 25px';
        });
    }
}

// เรียกใช้เมื่อ resize หน้าจอ
window.addEventListener('resize', checkResponsive);
checkResponsive(); // เรียกใช้ทันทีเมื่อโหลดหน้า

// ฟังก์ชันสำหรับแสดงข้อความต้อนรับ
function showWelcomeMessage() {
    console.log('ยินดีต้อนรับสู่เว็บไซต์แนะนำจังหวัดกระบี่!');
    console.log('เว็บไซต์นี้จัดทำโดย นางสาวสมใจ รักการเดินทาง');
}

// เรียกใช้ฟังก์ชันต้อนรับเมื่อโหลดหน้า
showWelcomeMessage();

// ฟังก์ชันสำหรับการนับจำนวนผู้เยียมชม (จำลอง)
let visitCount = localStorage.getItem('visitCount') || 0;
visitCount++;
localStorage.setItem('visitCount', visitCount);

// แสดงจำนวนผู้เยียมชมใน console
console.log(`คุณเป็นผู้เยียมชมคนที่ ${visitCount} ของเว็บไซต์นี้`);

// เพิ่มเอฟเฟกต์ loading spinner (เผื่อใช้ในอนาคต)
function showLoadingSpinner() {
    const spinner = document.createElement('div');
    spinner.id = 'loading-spinner';
    spinner.innerHTML = '🌊 กำลังโหลด...';
    spinner.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.9);
        padding: 20px;
        border-radius: 10px;
        font-size: 18px;
        z-index: 1000;
        display: none;
    `;
    document.body.appendChild(spinner);
}

function hideLoadingSpinner() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
}

// เรียกใช้ spinner
showLoadingSpinner();