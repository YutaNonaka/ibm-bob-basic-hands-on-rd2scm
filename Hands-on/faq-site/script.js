// DOMが読み込まれた後に実行
document.addEventListener('DOMContentLoaded', function() {
    // すべてのFAQ質問ボタンを取得
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    // 各質問ボタンにクリックイベントを追加
    faqQuestions.forEach(function(question) {
        question.addEventListener('click', function() {
            // クリックされた質問の親要素（faq-item）を取得
            const faqItem = this.parentElement;
            
            // activeクラスをトグル（追加/削除）
            faqItem.classList.toggle('active');
            
            // アクセシビリティのためのaria属性を更新
            const isActive = faqItem.classList.contains('active');
            this.setAttribute('aria-expanded', isActive);
        });
        
        // 初期状態でaria-expanded属性を設定
        question.setAttribute('aria-expanded', 'false');
    });
    
    // テーマ切り替え機能
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    if (!themeToggle || !themeIcon) return;
    const body = document.body;
    
    // ローカルストレージからテーマ設定を読み込む
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.textContent = '☀️';
    }
    
    // テーマ切り替えボタンのクリックイベント
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        
        // アイコンを切り替え
        if (body.classList.contains('dark-theme')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // オプション: 最初の質問を自動的に開く（コメントアウト可能）
    // if (faqQuestions.length > 0) {
    //     faqQuestions[0].click();
    // }
});

// Made with Bob
