// زر الدردشة العائم
function createChatWidget() {
    // التحقق من وجود الزر مسبقاً
    if (document.getElementById('chatFloatBtn')) {
        return;
    }
    
    // إنشاء زر الدردشة
    const chatBtn = document.createElement('a');
    chatBtn.id = 'chatFloatBtn';
    chatBtn.className = 'chat-float-btn pulse';
    chatBtn.href = 'chat-support.html';
    chatBtn.innerHTML = `
        <i class="fas fa-headset"></i>
        <span class="chat-label">خدمة العملاء</span>
        <span class="chat-notification">1</span>
    `;
    
    // إضافة الزر للصفحة
    document.body.appendChild(chatBtn);
    
    // إزالة تأثير النبض بعد أول نقرة
    chatBtn.addEventListener('click', function() {
        this.classList.remove('pulse');
        const notification = this.querySelector('.chat-notification');
        if (notification) {
            notification.style.display = 'none';
        }
    });
    
    // إظهار الإشعار بعد 30 ثانية من عدم النشاط
    let inactiveTimer = setTimeout(() => {
        showNotification();
    }, 30000);
    
    // إعادة تعيين المؤقت عند أي نشاط
    document.addEventListener('click', resetInactivityTimer);
    document.addEventListener('scroll', resetInactivityTimer);
    document.addEventListener('keypress', resetInactivityTimer);
    
    function resetInactivityTimer() {
        clearTimeout(inactiveTimer);
        inactiveTimer = setTimeout(() => {
            showNotification();
        }, 30000);
    }
    
    function showNotification() {
        const notification = chatBtn.querySelector('.chat-notification');
        if (notification) {
            notification.style.display = 'flex';
            chatBtn.classList.add('pulse');
        }
    }
}

// تهيئة الودجت عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحميل ملف CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'chat-widget.css';
    document.head.appendChild(link);
    
    // تحميل Font Awesome إذا لم يكن محملاً
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(faLink);
    }
    
    // إنشاء الودجت
    setTimeout(() => {
        createChatWidget();
    }, 1000);
});

// إنشاء الودجت فوراً إذا كانت الصفحة محملة بالفعل
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatWidget);
} else {
    createChatWidget();
}
