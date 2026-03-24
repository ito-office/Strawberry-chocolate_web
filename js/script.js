document.addEventListener('DOMContentLoaded', () => {
    // スクロールアニメーション (js-item-fade)
    const fadeElements = document.querySelectorAll('.js-item-fade');

    const observerOptions = {
        root: null,
        threshold: 0.15 // チョコが15%見えたら実行（TOP画に合わせて調整）
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-active');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));


    // 画面の中に要素が入ってきたら、クラス「is-active」を付与する
const observeAction = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-active');
        }
    });
};

// 監視の設定
const options = {
    threshold: 0.2 // 20%くらい見えたら実行
};

const observer1 = new IntersectionObserver(observeAction, options);

// クラス「js-item-fade」がついた要素をすべて監視する
const targets = document.querySelectorAll('.js-item-fade');
targets.forEach(target => {
    observer1.observe(target);
});

    // ★追加：お問い合わせフォームの送信時の挙動
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // 実際の送信をキャンセル
            alert('お問い合わせありがとうございます。送信が完了しました。（デモ画面です）');
            contactForm.reset(); // フォームをリセット
        });
    }
});