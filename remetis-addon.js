// remetis-addon.js
(function() {
    // ==========================================
    // 1. Chart.js を自動で読み込む処理
    // ==========================================
    if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/chart.js";
        document.head.appendChild(script);
    }

    // ==========================================
    // 2. 権限チェックとUI構築（先ほどのコードをそのまま入れます）
    // ==========================================
    const SUPABASE_URL = 'https://pemabkjmupzbtjumupsj.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_USrF0lx2X-wTHJk4tKDyZw_Fzvpgqeb';

    async function checkAddonPermission(clientId) {
        // ... (先ほどのチェック処理) ...
    }

    function getRemetisUserInfo() {
        // ... (ユーザー情報の取得処理) ...
    }

    function createOverlay() {
        // ... (画面の構築処理) ...
    }

    async function injectHeaderButton() {
        // ... (ボタンの埋め込み処理) ...
    }

    // ... (データ取得・グラフ生成の処理) ...

    // スクリプトが読み込まれたら実行を開始
    window.addEventListener('load', () => {
        setTimeout(createOverlay, 2000);
        setInterval(injectHeaderButton, 1000);
    });
})();
